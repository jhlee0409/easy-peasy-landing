'use client';

import { Copy, ExternalLink, Terminal, Sparkles, Code2 } from 'lucide-react';

interface PromptResultProps {
  stitchPrompt: string;
  studioPrompt: string;
  activeTab: 'stitch' | 'studio';
  onTabChange: (tab: 'stitch' | 'studio') => void;
  onCopy: (text: string) => void;
  tips: { title: string; desc: string }[];
}

export default function PromptResult({
  stitchPrompt,
  studioPrompt,
  activeTab,
  onTabChange,
  onCopy,
  tips,
}: PromptResultProps) {
  const hasAnyPrompt = stitchPrompt || studioPrompt;
  const activePrompt = activeTab === 'stitch' ? stitchPrompt : studioPrompt;

  return (
    <div className="flex flex-col h-full">
      {!hasAnyPrompt ? (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-5 max-w-sm">
            <Terminal className="w-10 h-10 text-zinc-800 mx-auto" />
            <div className="space-y-2">
              <p className="text-[15px] text-zinc-500">생성된 프롬프트가 여기에 표시됩니다</p>
              <p className="text-[13px] text-zinc-600">왼쪽에서 서비스 정보를 입력한 뒤 Stitch 또는 AI Studio 버튼을 눌러주세요</p>
            </div>
            <div className="pt-3 space-y-3 text-left">
              <div className="flex items-start gap-3 text-[13px] text-zinc-600">
                <span className="text-zinc-500 font-mono shrink-0">01</span>
                <span>서비스명, 컨셉, 핵심 기능 입력</span>
              </div>
              <div className="flex items-start gap-3 text-[13px] text-zinc-600">
                <span className="text-indigo-400/60 font-mono shrink-0">02</span>
                <span><span className="text-indigo-400/80">Stitch</span> 프롬프트 생성 → Google Stitch에 붙여넣기</span>
              </div>
              <div className="flex items-start gap-3 text-[13px] text-zinc-600">
                <span className="text-fuchsia-400/60 font-mono shrink-0">03</span>
                <span><span className="text-fuchsia-400/80">AI Studio</span> 프롬프트 생성 → Build App에 붙여넣기</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* 탭 전환 */}
          <div className="flex items-center border-b border-zinc-800 px-5 h-11 shrink-0">
            <div className="flex gap-1.5">
              {stitchPrompt && (
                <button
                  onClick={() => onTabChange('stitch')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                    activeTab === 'stitch'
                      ? 'bg-indigo-500/15 text-indigo-400'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Stitch
                </button>
              )}
              {studioPrompt && (
                <button
                  onClick={() => onTabChange('studio')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                    activeTab === 'studio'
                      ? 'bg-fuchsia-500/15 text-fuchsia-400'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Studio
                </button>
              )}
            </div>
          </div>

          {/* 프롬프트 내용 */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <pre className="text-[14px] font-mono text-zinc-300 leading-relaxed whitespace-pre-wrap">
              {activePrompt}
            </pre>
          </div>

          {/* 하단: CTA + 팁 */}
          <div className="border-t border-zinc-800 shrink-0">
            <div className="px-5 py-3.5 flex gap-3">
              <button
                onClick={() => onCopy(activePrompt)}
                className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-[14px] font-medium py-3 rounded-lg transition-colors"
              >
                <Copy className="w-4 h-4" />
                프롬프트 복사
              </button>
              <a
                href={activeTab === 'stitch' ? 'https://stitch.withgoogle.com/' : 'https://aistudio.google.com/apps'}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-1 flex items-center justify-center gap-2 text-white text-[14px] font-medium py-3 rounded-lg transition-colors ${
                  activeTab === 'stitch'
                    ? 'bg-indigo-600 hover:bg-indigo-700'
                    : 'bg-fuchsia-600 hover:bg-fuchsia-700'
                }`}
              >
                {activeTab === 'stitch' ? 'Stitch' : 'AI Studio'} 열기
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            {activeTab === 'studio' && tips.length > 0 && (
              <div className="px-5 pb-3.5 space-y-1.5">
                {tips.map((tip) => (
                  <div key={tip.title} className="text-[12px] text-zinc-600">
                    <span className="text-zinc-500 font-medium">{tip.title}</span> — {tip.desc}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
