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
  const hasBoth = stitchPrompt && studioPrompt;
  const activePrompt = activeTab === 'stitch' ? stitchPrompt : studioPrompt;

  return (
    <div className="flex flex-col h-full">
      {!hasAnyPrompt ? (
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center space-y-5 max-w-sm">
            <Terminal className="w-10 h-10 text-zinc-800 mx-auto" />
            <div className="space-y-2">
              <p className="text-[15px] text-zinc-500">생성된 프롬프트가 여기에 표시됩니다</p>
              <p className="text-[13px] text-zinc-600">왼쪽에서 서비스 정보를 입력한 뒤 생성 버튼을 눌러주세요</p>
            </div>
            <div className="pt-3 space-y-3 text-left">
              <div className="flex items-start gap-3 text-[13px] text-zinc-600">
                <span className="text-zinc-500 font-mono shrink-0">01</span>
                <span>서비스명, 컨셉, 핵심 기능 입력</span>
              </div>
              <div className="flex items-start gap-3 text-[13px] text-zinc-600">
                <span className="text-zinc-400 font-mono shrink-0">02</span>
                <span><span className="text-zinc-300">Google Stitch</span> 프롬프트 생성 → Stitch에 붙여넣기</span>
              </div>
              <div className="flex items-start gap-3 text-[13px] text-zinc-600">
                <span className="text-zinc-400 font-mono shrink-0">03</span>
                <span><span className="text-zinc-300">AI Studio Build</span> 프롬프트 생성 → Build App에 붙여넣기</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* 탭 전환 — 둘 다 있을 때만 표시 */}
          {hasBoth && (
            <div className="flex items-center border-b border-zinc-800 px-5 h-11 shrink-0">
              <div className="flex gap-1.5">
                <button
                  onClick={() => onTabChange('stitch')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                    activeTab === 'stitch'
                      ? 'bg-zinc-200/10 text-zinc-200'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Stitch
                </button>
                <button
                  onClick={() => onTabChange('studio')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[13px] font-medium transition-colors ${
                    activeTab === 'studio'
                      ? 'bg-zinc-200/10 text-zinc-200'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  Studio
                </button>
              </div>
            </div>
          )}

          {/* 프롬프트 내용 */}
          <div className="flex-1 overflow-y-auto px-5 py-4">
            <div className="inline-flex items-center gap-1.5 text-[11px] text-zinc-500 bg-zinc-800/60 border border-zinc-700/50 rounded px-2 py-0.5 mb-3">
              <svg className="w-3 h-3" viewBox="0 0 16 16" fill="none"><path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8zm9-3a1 1 0 11-2 0 1 1 0 012 0zM6.75 7.75a.75.75 0 000 1.5h.5v2h-.5a.75.75 0 000 1.5h2.5a.75.75 0 000-1.5H9v-2.75a.75.75 0 00-.75-.75h-1.5z" fill="currentColor"/></svg>
              AI(Google Gemini)에 의해 생성된 결과물입니다
            </div>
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
                className="flex-1 flex items-center justify-center gap-2 bg-zinc-100 hover:bg-white text-zinc-900 text-[14px] font-medium py-3 rounded-lg transition-colors"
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
