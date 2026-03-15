'use client';

import { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import type { PromptInput } from '@/lib/prompts';
import { useAuth } from '@/lib/auth-context';
import Header from '@/components/header';
import InputForm from '@/components/input-form';
import PromptResult from '@/components/prompt-result';

const STUDIO_TIPS = [
  { title: '시각적 수정', desc: '주석 모드(Annotation mode)로 드래그하면 코딩 없이 수정 가능' },
  { title: '에러 해결', desc: '"fix any build issues with the current code" 입력으로 해결' },
  { title: '배포', desc: 'Share 버튼으로 공유하거나 Google Cloud Run으로 배포' },
];

export default function Home() {
  const { user, getIdToken, signIn } = useAuth();

  const [input, setInput] = useState<PromptInput>({
    serviceName: '',
    concept: '',
    detailedDescription: '',
    features: [''],
    mood: '',
    targetAudience: '',
    ctaText: '',
    illustrationStyle: '',
    serviceType: '',
    pageGoal: '',
    additionalRequests: '',
    hasLogo: false,
    hasStitchPrompt: false,
  });

  const [stitchPrompt, setStitchPrompt] = useState('');
  const [studioPrompt, setStudioPrompt] = useState('');
  const [activeTab, setActiveTab] = useState<'stitch' | 'studio'>('stitch');
  const [isGeneratingStitch, setIsGeneratingStitch] = useState(false);
  const [isGeneratingStudio, setIsGeneratingStudio] = useState(false);
  const [stitchError, setStitchError] = useState<string | null>(null);
  const [studioError, setStudioError] = useState<string | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState('');
  const [elapsed, setElapsed] = useState(0);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [rateLimit, setRateLimit] = useState<number | null>(null);
  const [needsLogin, setNeedsLogin] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isGenerating = isGeneratingStitch || isGeneratingStudio;

  // Fetch usage on auth state change
  useEffect(() => {
    const fetchUsage = async () => {
      const headers: Record<string, string> = {};
      const token = await getIdToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;

      try {
        const res = await fetch('/api/usage', { headers });
        if (res.ok) {
          const data = await res.json();
          setRemaining(data.remaining);
          setRateLimit(data.limit);
        }
      } catch {
        // silent fail
      }
    };
    fetchUsage();
  }, [user, getIdToken]);

  useEffect(() => {
    if (!isGenerating) {
      setElapsed(0);
      return;
    }
    const start = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 1000);
    return () => clearInterval(id);
  }, [isGenerating]);

  const handleInputChange = (updates: Partial<PromptInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...input.features];
    newFeatures[index] = value;
    setInput((prev) => ({ ...prev, features: newFeatures }));
  };

  const addFeature = () => {
    setInput((prev) => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeature = (index: number) => {
    if (input.features.length > 1) {
      setInput((prev) => ({ ...prev, features: prev.features.filter((_, i) => i !== index) }));
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setLogoPreview(src);
      handleInputChange({ hasLogo: true });

      const img = new globalThis.Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        try {
          const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          let r = 0, g = 0, b = 0, count = 0;
          for (let i = 0; i < data.length; i += 4) {
            if (data[i + 3] > 128) {
              r += data[i];
              g += data[i + 1];
              b += data[i + 2];
              count++;
            }
          }
          if (count > 0) {
            r = Math.floor(r / count);
            g = Math.floor(g / count);
            b = Math.floor(b / count);
            const hex = `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
            handleInputChange({ mood: `로고 추출 컬러 (${hex})` });
          }
        } catch (err) {
          console.error('Canvas image data read error', err);
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleGenerate = async (type: 'stitch' | 'studio') => {
    const setLoading = type === 'stitch' ? setIsGeneratingStitch : setIsGeneratingStudio;
    const setError = type === 'stitch' ? setStitchError : setStudioError;
    const setPrompt = type === 'stitch' ? setStitchPrompt : setStudioPrompt;

    setLoading(true);
    setError(null);
    setNeedsLogin(false);
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      const token = await getIdToken();
      if (token) headers['Authorization'] = `Bearer ${token}`;

      const res = await fetch('/api/generate', {
        method: 'POST',
        headers,
        body: JSON.stringify({ type, input }),
      });
      const data = await res.json();

      if (res.status === 429) {
        setError(data.error);
        if (data.needsLogin) setNeedsLogin(true);
        return;
      }

      if (!res.ok) throw new Error(data.error);

      if (data.remaining !== undefined) setRemaining(data.remaining);
      if (data.limit !== undefined) setRateLimit(data.limit);

      setPrompt(data.result);
      if (type === 'stitch') handleInputChange({ hasStitchPrompt: true });
      setActiveTab(type);
    } catch (error) {
      console.error(`Error generating ${type} prompt:`, error);
      const msg = error instanceof Error ? error.message : '오류가 발생했습니다. 네트워크 상태를 확인해주세요.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateStitch = () => handleGenerate('stitch');
  const handleGenerateStudio = () => handleGenerate('studio');

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage('클립보드에 복사되었습니다');
      setTimeout(() => setToastMessage(''), 3000);
    });
  };

  return (
    <div className="h-screen flex flex-col bg-[#0A0A0A] text-zinc-50 font-pretendard">
      <Header onToast={setToastMessage} />

      <main className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-2">
        {/* 좌: 입력 */}
        <div className="min-h-0 lg:border-r lg:border-zinc-800">
          <InputForm
            input={input}
            onInputChange={handleInputChange}
            onFeatureChange={handleFeatureChange}
            onAddFeature={addFeature}
            onRemoveFeature={removeFeature}
            onGenerateStitch={handleGenerateStitch}
            onGenerateStudio={handleGenerateStudio}
            isGeneratingStitch={isGeneratingStitch}
            isGeneratingStudio={isGeneratingStudio}
            stitchError={stitchError}
            studioError={studioError}
            logoPreview={logoPreview}
            onLogoUpload={handleLogoUpload}
            fileInputRef={fileInputRef}
            elapsed={elapsed}
            remaining={remaining}
            rateLimit={rateLimit}
            needsLogin={needsLogin}
            isLoggedIn={!!user}
            onSignIn={signIn}
          />
        </div>

        {/* 우: 결과 */}
        <div className="min-h-0 border-t lg:border-t-0 border-zinc-800">
          <PromptResult
            stitchPrompt={stitchPrompt}
            studioPrompt={studioPrompt}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onCopy={copyToClipboard}
            tips={STUDIO_TIPS}
          />
        </div>
      </main>

      {/* Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-medium px-4 py-2 rounded-lg shadow-xl"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
