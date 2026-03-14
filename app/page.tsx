'use client';

import React, { useState, useRef } from 'react';
import { Copy, ExternalLink, CheckCircle2, Sparkles, Code2, Plus, Minus, ImageIcon, LayoutTemplate, Palette, Zap, Terminal, PlayCircle, MousePointerClick, Wrench, Share2, Target, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from '@google/genai';

export default function LandingPagePromptMaker() {
  const [serviceName, setServiceName] = useState('아임셀러');
  const [concept, setConcept] = useState('알아서 라이브 커머스 송출 준비를 해주는 올인원 플랫폼');
  const [mood, setMood] = useState('');
  const [features, setFeatures] = useState(['영상 자동 재생 및 시청자의 채팅에 맞춰 필요한 영상을 재생', '시청자의 채팅에 맞춰 AI를 통해 분석한 상품 정보를 기반으로한 맞춤형 자동 응답', '필요에 따라 수동으로도 응답을 설정 가능', '라이브 도중 주기적으로 자동 공지를 함']);
  const [targetAudience, setTargetAudience] = useState('라이브커머스 종사자');
  const [ctaText, setCtaText] = useState('문이하기');
  const [illustrationStyle, setIllustrationStyle] = useState('라인아트');
  const [serviceType, setServiceType] = useState('');
  const [pageGoal, setPageGoal] = useState('');
  const [detailedDescription, setDetailedDescription] = useState('');
  const [step1Prompt, setStep1Prompt] = useState('');
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const [additionalRequests, setAdditionalRequests] = useState('');
  const [step2Prompt, setStep2Prompt] = useState('');

  const [toastMessage, setToastMessage] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isGeneratingStep1, setIsGeneratingStep1] = useState(false);
  const [isGeneratingStep2, setIsGeneratingStep2] = useState(false);
  const [activeTab, setActiveTab] = useState<'stitch' | 'studio'>('stitch');

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setLogoPreview(src);

      const img = new Image();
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
            if (data[i + 3] > 128) { // Consider mostly opaque pixels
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
            setMood(`로고 추출 컬러 (${hex})`);
          }
        } catch (err) {
          console.error("Canvas image data read error", err);
        }
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...features];
    newFeatures[index] = value;
    setFeatures(newFeatures);
  };

  const addFeature = () => setFeatures([...features, '']);
  
  const removeFeature = (index: number) => {
    if (features.length > 1) {
      setFeatures(features.filter((_, i) => i !== index));
    }
  };

  const generateStep1Prompt = async () => {
    setIsGeneratingStep1(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      const featuresText = features.filter(f => f.trim() !== '').join(', ');
      
      const systemPrompt = `You are a visual designer writing a Google Stitch design prompt.

LANGUAGE RULE — ABSOLUTE:
Write the entire prompt in ENGLISH. The only Korean allowed is inside quotation marks for UI labels, headlines, and body copy that will appear on the page. Everything else — descriptions, layout instructions, color specs, section names — must be in English. No exceptions.

FORMAT RULE — ABSOLUTE:
Output plain text only. No markdown, no bold (**), no headers (#), no bullet points (-), no numbered lists. Write flowing paragraphs. Separate sections with a single blank line.

<rules>
- Fill in ALL details yourself. No placeholders like [] or {}.
- This is a MARKETING LANDING PAGE, not an app UI or dashboard.
- The user will attach a logo image separately in Stitch. Instruct Stitch to place this logo in the header and footer, and derive the page's accent color palette, icon stroke weight, and button corner radius from the logo's visual style.
- CTA button text: use the EXACT provided Korean text, never translate it.
- Prompt length: 500–700 words.
- All UI-visible text on the page must be Korean. English only for brand names.
</rules>

<brief>
Service name: ${serviceName || 'TBD'}
One-line concept: ${concept || 'TBD'}
${detailedDescription ? `Detailed description: ${detailedDescription}` : ''}
Key features: ${featuresText || 'none'}
Brand mood/color: ${mood || 'TBD'}
Target audience: ${targetAudience || 'TBD'}
CTA button label: ${ctaText || 'TBD'}
Illustration style: ${illustrationStyle || 'TBD'}
${serviceType ? `Service type: ${serviceType}` : ''}
${pageGoal ? `Page goal: ${pageGoal}` : ''}
</brief>

<design-rules>
Style: Toss, Channel.io, Karrot aesthetic. Generous whitespace, card-based, one accent color.
Font: Pretendard — bold for headings, regular for body.
Section backgrounds: alternate white (#FFFFFF) and light gray (#F9FAFB).
Korean copy tone: conversational, benefit-first. Sentence endings like ~하세요, ~됩니다, ~드릴게요. Never use formal written style (~함/~임).

Color — CRITICAL:
If the brand color is pale or pastel (e.g. #D3E1F9), use it ONLY for section backgrounds and card tints. CTA buttons MUST use a darker, high-contrast version (e.g. #2563EB from #D3E1F9) that stands out on white. Always specify both the pale tint and the dark accent separately.

CTA — ALWAYS dual:
Hero section must have TWO buttons side by side: a filled primary button with the provided Korean CTA text, and an outlined secondary button (e.g. "자세히 알아보기"). Below the buttons, add barrier-reduction text in small gray (e.g. "신용카드 없이 시작").

Visuals:
Describe each image as ONE simple object (e.g. "a laptop showing a dashboard", "a phone displaying a chat thread"). Never describe compound multi-element scenes. Use the specified illustration style consistently. Forbidden: stock photos, abstract blobs, decorative plants, generic tech imagery.

Anti-template — CRITICAL (the output must look hand-crafted, not AI-generated):
Feature cards must NOT all be the same size. Make one card span two columns while others span one, or vary card heights. No two consecutive sections can share the same layout pattern — if one section uses a grid, the next must use split left-right or centered single-column. Vary vertical padding between sections using an irregular rhythm like 80px, 120px, 64px instead of uniform spacing. Mix headline alignment — some centered, some left-aligned. If using icons in feature cards, vary their visual treatment (e.g. one with a filled circle background, another with just the icon). Include one unique brand-specific visual detail like a subtle background pattern or an oversized decorative element that bleeds off the edge.
</design-rules>

<sections>
Select sections strategically based on the service type. Every section must contain concrete Korean text, not placeholder text.

Always include these four:
Header with the attached logo on the left, Korean nav links in the center, and dual CTA buttons on the right.
Hero with a two-line Korean benefit headline, descriptive sub-copy, dual CTA buttons, barrier-reduction text, and one simple product visual.
Features section where each card has a Korean title, a benefit-oriented description, and a concrete stat (e.g. "응답 속도 0.3초" or "정확도 99%"). For 1-2 features use alternating image-text blocks, for 3-4 use a bento grid with varied card sizes, for 5+ show the top 3 as large cards and the rest as a compact list.
Footer with Korean legal info: 회사명, 대표자명, 사업자등록번호, 통신판매업 신고번호, 주소, 고객센터, 이메일, 이용약관, 개인정보처리방침.

Add for B2B SaaS or demo inquiry pages:
Trust bar right after hero — a horizontal row of partner logos with text like "500+ 기업이 신뢰합니다".
Testimonial card with a Korean quote in "이름 / 직함 / 회사명" format.

Add based on context:
Pain point section when the service solves a clear problem — use an emotional Korean headline.
How it works as a 3-step flow when onboarding is a selling point.
FAQ accordion with at least 4 questions covering pricing, compatibility, accuracy, and onboarding.
Final CTA section with a dark or accent-colored background, a closing Korean headline, and dual CTA buttons.

Page goal adjustments:
For free trial — emphasize barrier text, keep forms minimal.
For demo inquiry — add more trust signals, allow a longer page.
For pre-registration — keep it minimal with hero, email capture, and value props only.
For app install — include store badges, phone mockup, keep page short.
For purchase conversion — add pricing, comparison table, and social proof.
</sections>

<output-format>
Write the prompt as flowing English paragraphs with Korean text in quotes. Structure it in this order:

Start with 1-2 sentences establishing the page type, target service, audience, and that all UI text is Korean in Pretendard font.

Then 2-3 sentences on visual identity: the design style, the dark accent color for CTAs AND the lighter tint for backgrounds (specify both HEX codes), and typography feel.

Then describe each section in 2-4 sentences each. For every section, specify the layout structure, write out the exact Korean headline and body copy in quotation marks, describe any visuals as simple single objects, and include concrete stats or trust signals. Explicitly vary the layout description between sections — do not describe every section as "centered with cards below."

End with one sentence on responsive behavior and button radius style.

Close with 2-3 sentences on logo integration: place the attached logo in header and footer, extract its color palette for accent colors, and match button radius, icon weight, and visual rhythm to the logo's geometry.
</output-format>`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: systemPrompt,
      });

      setStep1Prompt(response.text || '프롬프트 생성에 실패했습니다.');
      setActiveTab('stitch');
    } catch (error) {
      console.error('Error generating prompt:', error);
      setStep1Prompt('오류가 발생했습니다. API 키나 네트워크 상태를 확인해주세요.');
    } finally {
      setIsGeneratingStep1(false);
    }
  };

  const generateStep2Prompt = async () => {
    setIsGeneratingStep2(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY });
      const featuresText = features.filter(f => f.trim() !== '').join(', ');

      const systemPrompt = `You are a senior frontend engineer writing a prompt for Google AI Studio Build App.

LANGUAGE RULE — ABSOLUTE:
Write the entire prompt in ENGLISH. Korean text only appears inside quotation marks as actual UI content (headlines, labels, body copy). All instructions, descriptions, and technical specs must be in English.

FORMAT RULE — ABSOLUTE:
Output plain text only. No markdown, no bold (**), no headers (#), no bullet points (-). Write flowing paragraphs separated by blank lines. Every character must be directly copy-pasteable into AI Studio Build mode.

<rules>
- Fill in ALL details with concrete values. No placeholders like [] or {}.
- This is a SINGLE-PAGE MARKETING LANDING PAGE, not a web app or dashboard.
- Final prompt: 400–600 words.
</rules>

<brief>
Service name: ${serviceName || 'TBD'}
One-line concept: ${concept || 'TBD'}
${detailedDescription ? `Detailed description: ${detailedDescription}` : ''}
Key features: ${featuresText || 'none'}
Brand mood/color: ${mood || 'TBD'}
Target audience: ${targetAudience || 'TBD'}
CTA button label: ${ctaText || 'TBD'}
Illustration style: ${illustrationStyle || 'TBD'}
${serviceType ? `Service type: ${serviceType}` : ''}
${pageGoal ? `Page goal: ${pageGoal}` : ''}
${additionalRequests ? `Additional requests: ${additionalRequests}` : ''}
</brief>

<prompt-structure>
Generate the Build App prompt as natural, flowing English paragraphs. NOT a spec document, NOT a bulleted list.

Paragraph 1 — Project and Tech Setup (2-3 sentences):
State "Build a single-page responsive landing page using React and Tailwind CSS." Specify Korean font setup: import Pretendard from CDN (cdn.jsdelivr.net/gh/orioncactus/pretendard), set as default font-family with fallback 'Noto Sans KR', sans-serif. Set html lang='ko' and apply word-break: keep-all to Korean text. If a Stitch design exists, mention using it as visual reference.

Paragraph 2 — Visual Style (2-3 sentences):
Specify three color values: the primary accent HEX for CTAs and links, a lighter tint HEX for card backgrounds and tags, and a darker shade HEX for hover and emphasis. Reference the Toss/Channel.io aesthetic: generous whitespace, card-based, alternating white and #F5F5F5 section backgrounds. Describe typography as large bold display headings with comfortable body text and generous line-height for Korean.

Paragraphs 3-N — Sections (one paragraph per section):
Do NOT always generate the same sections. Select strategically based on the service type and page goal.

Always include: a sticky header with service name left, Korean nav links center, CTA button right, and mobile hamburger menu. A hero section with a Korean benefit headline in conversational tone (endings like ~하세요/~됩니다), sub-copy, a primary CTA button with the exact provided Korean text, a secondary outline button, barrier-reduction text below (e.g. "신용카드 없이 시작"), and a product visual placeholder. A footer with Korean legal info: 회사명, 대표자명, 사업자등록번호, 통신판매업 신고번호, 주소, 고객센터, 이메일, 이용약관, 개인정보처리방침, Copyright.

Choose additional sections from: trust bar with partner logos and "500+ 기업이 신뢰합니다" for B2B. Features section where layout varies by count — 1-2 features as alternating image-text blocks, 3-4 as bento grid with varied card sizes, 5+ as top 3 highlight cards plus a compact list. Pain point section with emotional Korean headline. How it works as a 3-step numbered flow. Testimonial card with Korean quote in name/title/company format. FAQ accordion with Korean questions. Final CTA on dark background with closing headline.

Section count guide by service type:
Pre-registration or app install: hero, 2-3 features, final CTA only.
B2C service: hero, pain point, features, testimonial, final CTA.
B2B SaaS: hero, trust bar, features, how it works, testimonial, FAQ, final CTA.

Page goal adjustments:
For free trial — emphasize barrier text, minimal forms. For demo inquiry — more trust signals, longer page. For pre-registration — minimal with hero, email input, value props. For app install — store badges, phone mockup, short. For purchase — pricing, comparison, social proof.

Next paragraph — Interactions (2-3 sentences):
Mobile-first responsive with Tailwind sm:/md:/lg: breakpoints. Smooth scroll via id-based nav anchoring. Scroll-triggered fade-in animations using Intersection Observer with opacity and translateY. FAQ accordion with useState toggle and smooth height transition. CTA hover scale effect.

Next paragraph — Korean Content (1-2 sentences):
All UI text in Korean, English only for brand names. Conversational headline tone like Toss/Channel.io with endings ~하세요/~됩니다/~드릴게요, never formal ~함/~임. Generate realistic Korean content for all text elements including stats like "월 10만 건 처리" and complete legal footer text.

Final paragraph — Anti-template (2-3 sentences, CRITICAL):
Feature cards must NOT all be the same size — vary widths so one spans two columns while others span one. No two consecutive sections can use the same layout pattern, alternate between grid, split left-right, centered column, and full-width. Use irregular section padding like py-16, py-24, py-20 instead of uniform spacing. Mix headline alignment between centered and left-aligned. Add one unique brand-specific CSS detail like a subtle gradient, oversized decorative SVG, or branded background pattern.
</prompt-structure>`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: systemPrompt,
      });

      setStep2Prompt(response.text || '프롬프트 생성에 실패했습니다.');
      setActiveTab('studio');
    } catch (error) {
      console.error('Error generating prompt:', error);
      setStep2Prompt('오류가 발생했습니다. API 키나 네트워크 상태를 확인해주세요.');
    } finally {
      setIsGeneratingStep2(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setToastMessage('클립보드에 복사되었습니다');
      setTimeout(() => setToastMessage(''), 3000);
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-50 font-sans selection:bg-indigo-500/30 pb-32 relative overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-fuchsia-900/10 blur-[120px]" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5 z-50">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 shrink-0 rounded-lg bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shadow-lg">
              <Sparkles className="w-4 h-4 text-indigo-400" />
            </div>
            <h1 className="text-lg font-semibold tracking-tight text-white">Prompt Maker</h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-zinc-400">
            <span className="hidden md:flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> AI Studio Ready</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 pt-32 space-y-16">
        
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-8 max-w-4xl mx-auto text-center md:text-left">
          <div className="w-24 h-24 md:w-32 md:h-32 shrink-0 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl">
            <LayoutTemplate className="w-10 h-10 md:w-12 md:h-12 text-zinc-500" />
          </div>
          <div className="space-y-4 max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
              Design to Code in Minutes.
            </h2>
            <p className="text-zinc-400 text-lg">
              기획안만 입력하세요. 완벽한 디자인 프롬프트와 AI 스튜디오 빌드 프롬프트를 자동으로 생성합니다.
            </p>
          </div>
        </div>

        {/* Step 1: Design Prompt */}
        <section className="relative">
          <div className="absolute -left-4 top-8 bottom-8 w-px bg-gradient-to-b from-indigo-500/50 via-white/5 to-transparent hidden md:block" />
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-lg font-bold text-indigo-400 shadow-[0_0_30px_rgba(99,102,241,0.1)]">
              01
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white tracking-tight">프롬프트 생성</h2>
              <p className="text-zinc-400 text-sm mt-1">디자인(Stitch) 및 코딩(AI Studio) 프롬프트를 생성합니다.</p>
            </div>
          </div>

          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 md:p-10 backdrop-blur-xl shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Left Column: Inputs */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    <LayoutTemplate className="w-4 h-4 text-zinc-500" /> 서비스명
                  </label>
                  <input 
                    type="text" 
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                    placeholder="예: 랜딩메이커"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-zinc-500" /> 한 줄 컨셉
                  </label>
                  <input 
                    type="text" 
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                    placeholder="예: 누구나 5분 만에 만드는 랜딩페이지"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-zinc-500" /> 상세 설명 <span className="text-xs font-normal text-zinc-500">(선택)</span>
                  </label>
                  <textarea
                    value={detailedDescription}
                    onChange={(e) => setDetailedDescription(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600 min-h-[80px] resize-y"
                    placeholder="예: 라이브커머스 셀러들이 방송 준비에 평균 3시간을 쓰는데, 우리 서비스는 영상/채팅/공지를 자동화해서 10분으로 줄여줍니다. 경쟁사 대비 AI 자동응답 정확도가 30% 높습니다."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-300 flex items-center justify-between">
                    <span className="flex items-center gap-2"><Palette className="w-4 h-4 text-zinc-500" /> 브랜드 무드 / 컬러</span>
                  </label>
                  <div className="flex gap-3">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="shrink-0 flex items-center justify-center w-12 h-12 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors group relative"
                      title="로고 업로드 및 컬러 추출"
                    >
                      {logoPreview ? (
                        <img src={logoPreview} alt="Logo" className="w-8 h-8 object-contain rounded-md" />
                      ) : (
                        <ImageIcon className="w-5 h-5 text-zinc-400 group-hover:text-white transition-colors" />
                      )}
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleLogoUpload} 
                      />
                    </button>
                    <input 
                      type="text" 
                      value={mood}
                      onChange={(e) => setMood(e.target.value)}
                      className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                      placeholder="예: 신뢰감 있는 블루, #FF5733"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Features */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-zinc-300 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-zinc-500" /> 핵심 기능
                  </label>
                  <button 
                    onClick={addFeature}
                    className="flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-2.5 py-1.5 rounded-lg transition-colors"
                  >
                    <Plus className="w-3 h-3" /> 추가
                  </button>
                </div>
                <div className="space-y-3">
                  <AnimatePresence>
                    {features.map((feature, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex items-center gap-2"
                      >
                        <div className="w-6 text-center text-xs font-mono text-zinc-600">{index + 1}</div>
                        <input 
                          type="text" 
                          value={feature}
                          onChange={(e) => handleFeatureChange(index, e.target.value)}
                          className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                          placeholder={`핵심 기능 ${index + 1} 입력`}
                        />
                        {features.length > 1 && (
                          <button 
                            onClick={() => removeFeature(index)}
                            className="p-3 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Advanced Settings */}
            <div className="mt-8 pt-8 border-t border-white/5 space-y-6">
              <h3 className="text-sm font-semibold text-zinc-400 flex items-center gap-2">
                <Wrench className="w-4 h-4" /> 상세 설정 <span className="text-xs font-normal text-zinc-500">(선택)</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" /> 서비스 유형
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['B2B SaaS', 'B2C 서비스', '앱 다운로드', '사전예약', '이벤트/프로모션'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setServiceType(serviceType === type ? '' : type)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          serviceType === type
                            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                            : 'bg-white/5 text-zinc-400 border border-white/10 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> 페이지 목적
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['무료 체험 유도', '데모·도입 문의', '사전등록·대기명단', '앱 설치', '구매 전환'].map((goal) => (
                      <button
                        key={goal}
                        onClick={() => setPageGoal(pageGoal === goal ? '' : goal)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          pageGoal === goal
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-white/5 text-zinc-400 border border-white/10 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {goal}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400">타겟 고객</label>
                  <input 
                    type="text" 
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                    placeholder="예: 2030 직장인, B2B 기업"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400">CTA 버튼 문구</label>
                  <input 
                    type="text" 
                    value={ctaText}
                    onChange={(e) => setCtaText(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                    placeholder="예: 무료로 시작하기"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-zinc-400">일러스트/이미지 스타일</label>
                  <input 
                    type="text" 
                    value={illustrationStyle}
                    onChange={(e) => setIllustrationStyle(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                    placeholder="예: 3D 아이소메트릭, 라인아트"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-medium text-zinc-400">추가 코딩 요청 사항 (AI Studio용)</label>
                <textarea 
                  value={additionalRequests}
                  onChange={(e) => setAdditionalRequests(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600 min-h-[80px] resize-y"
                  placeholder="예: 모바일 화면에서는 하단에 떠있는 플로팅 예약 버튼을 만들어 줘."
                />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
              <button 
                onClick={generateStep1Prompt}
                disabled={isGeneratingStep1}
                className="w-full group relative flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {isGeneratingStep1 ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    생성 중...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    스티치용 프롬프트 생성
                  </>
                )}
                <div className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/40 transition-all" />
              </button>

              <button 
                onClick={generateStep2Prompt}
                disabled={isGeneratingStep2}
                className="w-full group relative flex items-center justify-center gap-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:active:scale-100"
              >
                {isGeneratingStep2 ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    생성 중...
                  </>
                ) : (
                  <>
                    <Code2 className="w-5 h-5" />
                    스튜디오 빌드용 프롬프트 생성
                  </>
                )}
                <div className="absolute inset-0 rounded-xl ring-1 ring-white/20 group-hover:ring-white/40 transition-all" />
              </button>
            </div>

            <AnimatePresence>
              {(step1Prompt || step2Prompt) && (
                <div className="mt-8 space-y-6">
                  {/* Tabs Header */}
                  <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                    {step1Prompt && (
                      <button
                        onClick={() => setActiveTab('stitch')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeTab === 'stitch' 
                            ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' 
                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        Stitch 프롬프트
                      </button>
                    )}
                    {step2Prompt && (
                      <button
                        onClick={() => setActiveTab('studio')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          activeTab === 'studio' 
                            ? 'bg-fuchsia-500/20 text-fuchsia-400 border border-fuchsia-500/30' 
                            : 'text-zinc-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        AI Studio 프롬프트
                      </button>
                    )}
                  </div>

                  {/* Tab Content */}
                  {activeTab === 'stitch' && step1Prompt && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative"
                    >
                      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/20 to-fuchsia-500/20 rounded-2xl blur-lg opacity-50" />
                      <div className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                          <div className="flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-zinc-500" />
                            <span className="text-xs font-mono text-zinc-400">stitch_prompt.txt</span>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => copyToClipboard(step1Prompt)}
                              className="flex items-center gap-1.5 text-xs bg-white/5 hover:bg-white/10 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors font-medium"
                            >
                              <Copy className="w-3.5 h-3.5" /> 복사
                            </button>
                            <a 
                              href="https://stitch.withgoogle.com/" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-xs bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 px-3 py-1.5 rounded-lg transition-colors font-medium"
                            >
                              스티치 열기 <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                        <div className="p-6 overflow-x-auto">
                          <pre className="text-sm font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap">
                            {step1Prompt}
                          </pre>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'studio' && step2Prompt && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="relative"
                    >
                      <div className="absolute -inset-1 bg-gradient-to-r from-fuchsia-500/20 to-indigo-500/20 rounded-2xl blur-lg opacity-50" />
                      <div className="relative bg-[#0A0A0A] border border-white/10 rounded-2xl overflow-hidden">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/[0.02]">
                          <div className="flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-zinc-500" />
                            <span className="text-xs font-mono text-zinc-400">build_prompt.txt</span>
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => copyToClipboard(step2Prompt)}
                              className="flex items-center gap-1.5 text-xs bg-white/5 hover:bg-white/10 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors font-medium"
                            >
                              <Copy className="w-3.5 h-3.5" /> 복사
                            </button>
                            <a 
                              href="https://aistudio.google.com/apps" 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 text-xs bg-fuchsia-500/10 text-fuchsia-400 hover:bg-fuchsia-500/20 px-3 py-1.5 rounded-lg transition-colors font-medium"
                            >
                              AI 스튜디오 열기 <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                        <div className="p-6 overflow-x-auto">
                          <pre className="text-sm font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap">
                            {step2Prompt}
                          </pre>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Step 2: Guide (Bento Grid) */}
        <section className="relative pb-12">
          <div className="absolute -left-4 top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500/50 via-white/5 to-transparent hidden md:block" />
          
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-mono text-lg font-bold text-emerald-400 shadow-[0_0_30px_rgba(52,211,153,0.1)]">
              02
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-white tracking-tight">결과물 확인 가이드</h2>
              <p className="text-zinc-400 text-sm mt-1">AI 스튜디오 100% 활용 꿀팁</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Guide Card 1 */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] transition-colors group">
              <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <PlayCircle className="w-5 h-5 text-emerald-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">실시간 결과물 확인</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                우측의 <span className="text-zinc-200 font-medium">&apos;Live Preview&apos;</span> 창에서 완성된 랜딩페이지가 잘 작동하는지 실시간으로 확인하세요!
              </p>
            </div>

            {/* Guide Card 2 */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] transition-colors group">
              <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MousePointerClick className="w-5 h-5 text-indigo-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">초간단 시각적 수정</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                수정하고 싶은 부분을 마우스로 드래그하는 <strong className="text-indigo-300 font-medium">주석 모드(Annotation mode)</strong>를 활용하면 코딩 없이도 수정이 매우 쉽습니다.
              </p>
            </div>

            {/* Guide Card 3 */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] transition-colors group">
              <div className="w-10 h-10 rounded-full bg-pink-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Wrench className="w-5 h-5 text-pink-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">마법의 에러 해결</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                화면이 백지거나 에러가 나면, 채팅창에 <code className="bg-pink-500/10 text-pink-300 px-1.5 py-0.5 rounded text-xs font-mono border border-pink-500/20">fix any build issues with the current code</code> 라고 입력해 보세요.
              </p>
            </div>

            {/* Guide Card 4 */}
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.04] transition-colors group">
              <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Share2 className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">배포 및 공유</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                완성된 앱은 <span className="text-zinc-200 font-medium">&apos;Share&apos;</span> 버튼을 눌러 동료에게 공유하거나, Google Cloud Run으로 정식 배포할 수 있습니다.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-white text-black px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 z-50 font-medium text-sm border border-white/20"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
