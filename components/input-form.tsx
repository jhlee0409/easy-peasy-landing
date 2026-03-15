'use client';

import { Plus, Minus, ImageIcon, Sparkles, Code2 } from 'lucide-react';
import type { PromptInput } from '@/lib/prompts';

interface InputFormProps {
  input: PromptInput;
  onInputChange: (updates: Partial<PromptInput>) => void;
  onFeatureChange: (index: number, value: string) => void;
  onAddFeature: () => void;
  onRemoveFeature: (index: number) => void;
  onGenerateStitch: () => void;
  onGenerateStudio: () => void;
  isGeneratingStitch: boolean;
  isGeneratingStudio: boolean;
  stitchError: string | null;
  studioError: string | null;
  logoPreview: string | null;
  onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  loadingMessage: string | null;
  remaining: number | null;
  rateLimit: number | null;
  usageLoading: boolean;
  needsLogin: boolean;
  isLoggedIn: boolean;
  onSignIn: () => Promise<boolean>;
}

export default function InputForm({
  input,
  onInputChange,
  onFeatureChange,
  onAddFeature,
  onRemoveFeature,
  onGenerateStitch,
  onGenerateStudio,
  isGeneratingStitch,
  isGeneratingStudio,
  stitchError,
  studioError,
  logoPreview,
  onLogoUpload,
  fileInputRef,
  loadingMessage,
  remaining,
  rateLimit,
  usageLoading,
  needsLogin,
  isLoggedIn,
  onSignIn,
}: InputFormProps) {
  const inputClass =
    'w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5 text-[14px] text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500/30 transition-colors';

  const hasFeatures = input.features.some(f => f.trim() !== '');
  const isAnyGenerating = isGeneratingStitch || isGeneratingStudio;
  const canGenerate = input.serviceName.trim() && input.concept.trim() && hasFeatures && !isAnyGenerating;

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
        {/* 서비스명 */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">
            서비스명 <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={input.serviceName}
            onChange={(e) => onInputChange({ serviceName: e.target.value })}
            className={inputClass}
            placeholder="예: 핏클래스, 데이터봇"
          />
        </div>

        {/* 한 줄 컨셉 */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">
            한 줄 컨셉 <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={input.concept}
            onChange={(e) => onInputChange({ concept: e.target.value })}
            className={inputClass}
            placeholder="예: 누구나 5분 만에 만드는 랜딩페이지"
          />
        </div>

        {/* 상세 설명 */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">상세 설명</label>
          <textarea
            value={input.detailedDescription}
            onChange={(e) => onInputChange({ detailedDescription: e.target.value })}
            className={`${inputClass} resize-y`}
            rows={6}
            placeholder="서비스에 대한 자세한 설명"
          />
        </div>

        {/* 핵심 기능 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[13px] font-medium text-zinc-400">
              핵심 기능 <span className="text-red-400">*</span>
            </label>
            <button
              onClick={onAddFeature}
              className="text-[13px] text-zinc-400 hover:text-zinc-200 flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> 추가
            </button>
          </div>
          <div className="space-y-2.5">
            {input.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <span className="text-xs font-mono text-zinc-600 w-5 text-right shrink-0">
                  {index + 1}
                </span>
                <input
                  type="text"
                  value={feature}
                  onChange={(e) => onFeatureChange(index, e.target.value)}
                  className={`flex-1 ${inputClass}`}
                  placeholder={`기능 ${index + 1}`}
                />
                {input.features.length > 1 && (
                  <button
                    onClick={() => onRemoveFeature(index)}
                    className="p-2 text-zinc-600 hover:text-red-400 transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 브랜드 무드 + 로고 */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">브랜드 무드 / 컬러</label>
          <div className="flex gap-2.5">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0 w-10 h-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center hover:border-zinc-700 transition-colors"
            >
              {logoPreview ? (
                <img src={logoPreview} alt="Logo" className="w-7 h-7 object-contain rounded" />
              ) : (
                <ImageIcon className="w-[18px] h-[18px] text-zinc-500" />
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onLogoUpload}
              />
            </button>
            <input
              type="text"
              value={input.mood}
              onChange={(e) => onInputChange({ mood: e.target.value })}
              className={`flex-1 ${inputClass}`}
              placeholder="예: 신뢰감 있는 블루, #FF5733"
            />
          </div>
        </div>

        {/* 서비스 유형 */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">서비스 유형</label>
          <div className="flex flex-wrap gap-2">
            {['B2B SaaS', 'B2C 서비스', '앱 다운로드', '사전예약', '이벤트/프로모션'].map((type) => (
              <button
                key={type}
                onClick={() => onInputChange({ serviceType: input.serviceType === type ? '' : type })}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
                  input.serviceType === type
                    ? 'bg-zinc-200 text-zinc-900 border border-zinc-300'
                    : 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-zinc-300'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* 페이지 목적 */}
        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">페이지 목적</label>
          <div className="flex flex-wrap gap-2">
            {['무료 체험 유도', '데모·도입 문의', '사전등록·대기명단', '앱 설치', '구매 전환'].map((goal) => (
              <button
                key={goal}
                onClick={() => onInputChange({ pageGoal: input.pageGoal === goal ? '' : goal })}
                className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-colors ${
                  input.pageGoal === goal
                    ? 'bg-zinc-200 text-zinc-900 border border-zinc-300'
                    : 'bg-zinc-900 text-zinc-500 border border-zinc-800 hover:text-zinc-300'
                }`}
              >
                {goal}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[13px] font-medium text-zinc-400">타겟 고객</label>
            <input
              type="text"
              value={input.targetAudience}
              onChange={(e) => onInputChange({ targetAudience: e.target.value })}
              className={inputClass}
              placeholder="예: 2030 직장인"
            />
          </div>
          <div className="space-y-2">
            <label className="text-[13px] font-medium text-zinc-400">CTA 버튼 문구</label>
            <input
              type="text"
              value={input.ctaText}
              onChange={(e) => onInputChange({ ctaText: e.target.value })}
              className={inputClass}
              placeholder="예: 무료로 시작하기"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[13px] font-medium text-zinc-400">추가 요청 <span className="text-zinc-600">(AI Studio용)</span></label>
          <textarea
            value={input.additionalRequests}
            onChange={(e) => onInputChange({ additionalRequests: e.target.value })}
            className={`${inputClass} resize-y`}
            rows={6}
            placeholder="예: 모바일에서 하단 플로팅 CTA 버튼 추가"
          />
        </div>

      </div>

      {/* 하단 고정: 생성 버튼 + 에러 */}
      <div className="border-t border-zinc-800 px-5 py-4 space-y-3">
        {/* 사용 횟수 / 사전 안내 */}
        {usageLoading ? (
          <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5 animate-pulse">
            <div className="h-1.5 flex-1 rounded-full bg-zinc-800" />
            <div className="w-10 h-4 rounded bg-zinc-800" />
          </div>
        ) : remaining !== null && rateLimit !== null ? (() => {
          const used = rateLimit - remaining;
          return (
            <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5">
              <span className="text-[12px] text-zinc-500 shrink-0">오늘</span>
              <div className="flex-1">
                <div className="h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${remaining === 0 ? 'bg-red-500' : remaining <= 3 ? 'bg-amber-500' : 'bg-zinc-400'}`}
                    style={{ width: `${(used / rateLimit) * 100}%` }}
                  />
                </div>
              </div>
              <span className={`text-[13px] font-semibold tabular-nums shrink-0 ${remaining === 0 ? 'text-red-400' : remaining <= 3 ? 'text-amber-400' : 'text-zinc-200'}`}>
                {used}<span className="text-zinc-500 font-normal">/{rateLimit}</span>
              </span>
            </div>
          );
        })() : !isLoggedIn ? (
          <div className="flex items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-2.5">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              <span className="text-[13px] text-zinc-300">하루 <span className="text-amber-400 font-semibold">3회</span> 무료</span>
            </div>
            <span className="text-[12px] text-zinc-500">로그인 시 10회</span>
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onGenerateStitch}
            disabled={!canGenerate}
            className="flex items-center justify-center gap-2.5 bg-zinc-100 hover:bg-white disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-900 text-[15px] font-semibold py-3.5 rounded-xl transition-colors"
          >
            {isGeneratingStitch ? (
              <>
                <div className="w-4 h-4 border-2 border-zinc-300 border-t-zinc-900 rounded-full animate-spin shrink-0" />
                {loadingMessage && <span className="text-zinc-500 text-[13px] truncate">{loadingMessage}</span>}
              </>
            ) : (
              <>
                <Sparkles className="w-4.5 h-4.5" />
                Google Stitch
              </>
            )}
          </button>
          <button
            onClick={onGenerateStudio}
            disabled={!canGenerate}
            className="flex items-center justify-center gap-2.5 bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-100 text-[15px] font-semibold py-3.5 rounded-xl border border-zinc-700 hover:border-zinc-600 disabled:border-zinc-800 transition-colors"
          >
            {isGeneratingStudio ? (
              <>
                <div className="w-4 h-4 border-2 border-zinc-600 border-t-zinc-100 rounded-full animate-spin shrink-0" />
                {loadingMessage && <span className="text-zinc-500 text-[13px] truncate">{loadingMessage}</span>}
              </>
            ) : (
              <>
                <Code2 className="w-4.5 h-4.5" />
                AI Studio Build
              </>
            )}
          </button>
        </div>

        {needsLogin && (stitchError || studioError) ? (
          <div className="text-[13px] bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2.5 flex items-center justify-between">
            <span className="text-zinc-300">{stitchError || studioError}</span>
            <button
              onClick={onSignIn}
              className="shrink-0 ml-3 px-3 py-1 bg-zinc-100 hover:bg-white text-zinc-900 text-[12px] font-medium rounded-md transition-colors"
            >
              Google로 로그인
            </button>
          </div>
        ) : (
          <>
            {stitchError && (
              <div className="text-[13px] text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2 flex items-center justify-between">
                <span>{stitchError}</span>
                <button onClick={onGenerateStitch} className="text-red-300 underline ml-3 shrink-0">재시도</button>
              </div>
            )}
            {studioError && (
              <div className="text-[13px] text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2 flex items-center justify-between">
                <span>{studioError}</span>
                <button onClick={onGenerateStudio} className="text-red-300 underline ml-3 shrink-0">재시도</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
