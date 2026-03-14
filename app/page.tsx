'use client';

import React, { useState, useRef } from 'react';
import { Copy, ExternalLink, Info, CheckCircle2, Sparkles, Code2, Rocket, Plus, Minus, ImageIcon, LayoutTemplate, Palette, Zap, Terminal, PlayCircle, MousePointerClick, Wrench, Share2 } from 'lucide-react';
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
      
      const systemPrompt = `Act as a senior UI designer specializing in Korean SaaS landing pages. The user will provide a project brief in Korean along with a logo image. You MUST analyze both and
  output a single Google Stitch prompt in English only.

  <strict-rules>
  - Output ONLY the Stitch prompt text. No preamble, no "Here's the prompt:", no explanation, no markdown. First character to last character must be copy-pasteable into Stitch.
  - Never return placeholders ({}) or instructions. Fill in every detail yourself.
  - This is a MARKETING LANDING PAGE for the KOREAN market. NOT an app UI, NOT a dashboard, NOT product screens.
  - Design mobile-first. All layouts must work at 375px viewport first, then scale to 1440px desktop.
  - Default visual style is product screenshot mockups in device frames (browser or phone). Do NOT use abstract illustrations unless the user explicitly requests it.
  - Adjectives must be design terminology only. Forbidden: "clean", "modern", "sleek", "professional", "sophisticated", "minimal", "elegant".
  - Final prompt must be 250-350 words in English. Count before outputting. Over 350 = failure.
  - The user will attach a logo image. Instruct Stitch to use it as-is in the header and derive all visual elements from the logo's design language.
  - CTA button text must use the EXACT provided Korean text. Do NOT rephrase or translate.
  </strict-rules>

  <korean-market-rules>
  ALL UI text must be in Korean. English allowed ONLY for brand names originally in English.

  Typography:
  - Default font: Pretendard. Alternatives: Noto Sans KR, Spoqa Han Sans Neo.
  - Size hierarchy: Display 48-60px (700 weight) → Heading 28-36px (700) → Body 16-17px (400) → Caption 13-14px (400)
  - Letter-spacing: -0.03em for headlines, 0 for body
  - Line-height: 1.5 minimum for body, 1.2-1.3 for display
  - Include CSS hint: word-break: keep-all for all Korean text blocks

  Headline tone:
  - Write in 토스/채널톡 conversational tone — direct, benefit-driven
  - Allowed endings: ~하세요 / ~됩니다 / ~드릴게요 / ~해보세요
  - Forbidden: English marketing copy translated to Korean, formal written style (~함 / ~임)
  - Max 2 lines for hero headline

  CTA pattern:
  - Dual CTA required: Primary filled button (도입 문의하기 / 무료 시작하기) + Secondary ghost button (자세히 알아보기 / 무료 체험하기)
  - If user provided CTA text, use as Primary. Generate appropriate Secondary.
  - Barrier-reduction text below Primary CTA (예: "신용카드 등록 없이 시작" / "1분이면 충분합니다")

  Trust signals (distribute across page, NOT in single section):
  - Customer logo banner: immediately below hero, minimum 6 logos in horizontal scroll
  - Testimonial section: Korean executive quote format (이름 / 직함 / 회사명) with photo placeholder
  - Number-based stats embedded near relevant features (예: "월 10만 건 처리" next to automation feature)

  Footer must include:
  - 회사명, 대표자명, 사업자등록번호, 주소, 고객센터 전화번호, 이메일
  - 이용약관, 개인정보처리방침 links
  - Copyright in Korean format
  </korean-market-rules>

  <input>
  - 서비스명: ${serviceName || '미정'}
  - 컨셉: ${concept || '미정'}
  - 핵심 기능: ${featuresText || '없음'}
  - 브랜드 무드/컬러: ${mood || '미정'}
  - 타겟 고객: ${targetAudience || '미정'}
  - CTA 버튼 문구: ${ctaText || '미정'}
  - 일러스트/이미지 스타일: ${illustrationStyle || '미정'}
  </input>

  <feature-to-section-mapping>
  All features become sections within a SINGLE landing page. Do NOT create separate screens.

  1. Mandatory section flow (do NOT skip or reorder):
     Header → Hero → Customer Logo Banner → Pain Point → Features → Testimonial → How It Works → FAQ → Final CTA → Legal Footer

  2. Feature block layout by count:
     - 1-2 features → full-width alternating left-visual/right-text, then right-visual/left-text
     - 3-4 features → asymmetric Bento tiles or staggered cards (NEVER uniform 3-column grid)
     - 5+ features → top 3 as highlight cards, rest as compact icon+text list

  3. Feature presentation: show as BENEFIT to visitor with visual:
     - Default: product screenshot mockup in browser/phone frame showing the feature in action
     - Realtime/streaming → mockup with live indicator dot and data overlay
     - AI/automation → before/after split or step flow with arrow connectors
     - Settings/control → floating panel mockup with toggle/switch preview
     - Chat/communication → Korean chat bubble mockup with realistic Korean messages
     - If user requested specific illustration style, use that instead of screenshot mockups

  4. Domain overlap: features sharing same domain merge into one block with visual split.

  5. Each feature block must include a number-based stat near it (예: "응답 속도 0.3초" / "정확도 99.2%").
  </feature-to-section-mapping>

  <concept-to-style-mapping>
  Analyze the concept across 3 axes, then combine from the palette:

  Axis 1 — Information density: High (data-heavy SaaS) / Medium (feature showcase) / Low (brand storytelling)
  Axis 2 — Emotional tone: Trust/authority / Curiosity/fun / Comfort/calm / Urgency/tension
  Axis 3 — Korean market segment: B2B enterprise (대기업/중견) / B2B SMB (스타트업/중소) / B2C consumer / Creator/freelancer

  Style palette:
  - Layout: Swiss grid / Bento grid / Editorial flow / Card-based / Asymmetric split
  - Decoration: Glassmorphism / Neumorphic / Flat / Brutalist / Organic curves
  - Spacing: Dense (24-32px) / Standard (40-64px) / Generous (80-120px)
  - Hero style: Product screenshot hero (default) / Split hero / Centered text-only / Full-bleed image
  - Background: Light default (white + #F9FAFB sections) / Dark (B2B enterprise or dev tools only)

  Examples:
  - High + Trust + B2B enterprise → Swiss grid + Flat + Dense + Product screenshot hero + Dark option
  - Low + Comfort + B2C → Editorial flow + Organic + Generous + Full-bleed image + Light
  - Medium + Curiosity + B2B SMB → Bento grid + Glassmorphism + Standard + Split hero + Light
  </concept-to-style-mapping>

  <color-palette-rules>
  Generate a 5-tier system from the brand color. Do NOT generate complementary or contrasting accent colors.

  1. Primary: provided HEX as-is (CTA buttons, key interactions, links)
  2. Primary-dark: same hue, increased saturation, decreased lightness (headlines, hover states, dark section backgrounds)
  3. Primary-light: same hue, decreased saturation, increased lightness (card backgrounds, hero tint, tag fills)
  4. Neutral scale: Text #1A1A1A → Sub-text #6B7280 → Border #E5E7EB → Surface #F9FAFB → Background #FFFFFF
  5. Semantic: Success #22C55E / Warning #F59E0B / Error #EF4444 (only if relevant features exist)

  If user provides color name or mood keyword → convert to HEX first, then expand.
  If nothing provided → derive Primary from concept analysis, then expand.
  </color-palette-rules>

  <visual-style-rules>
  Default: Product screenshot mockups in device frames.
  - Desktop features → browser frame mockup (Chrome-style top bar with dots)
  - Mobile features → iPhone/Android frame mockup with status bar
  - Dashboard features → floating panel mockup with drop shadow
  - Chat features → Korean chat interface mockup with realistic message bubbles in Korean

  If user specified illustration style, override defaults:
  - Use the specified style consistently across hero, features, and how-it-works
  - All illustrations must be described concretely (e.g., "isometric 3D laptop displaying a live stream dashboard with chat sidebar" NOT "an illustration")

  Forbidden:
  - Abstract geometric shapes with no clear meaning
  - Generic stock-photo style imagery
  - Wireframe-style placeholder boxes
  </visual-style-rules>

  <output-structure>
  Structure the Stitch prompt in this exact order:

  1. Context (1 sentence): "Design a single-page desktop landing page for [service name], a [nature] targeting [audience]. All UI text in Korean using Pretendard font."

  2. Aesthetic (2-3 sentences): Design style + 5-tier color system (list Primary, Primary-dark, Primary-light, Neutral text, Neutral surface) + typography hierarchy with px +
  visual style + 2 atmosphere keywords

  3. Sections (MANDATORY order, ALL Korean text):
     - Header (1 sentence): attached logo left + Korean nav labels + dual CTA (Primary filled + Secondary ghost)
     - Hero (2 sentences): Korean benefit headline in 토스 tone (max 2 lines) + Korean sub-copy + dual CTA with barrier-reduction text below + key visual (product mockup or
  specified illustration)
     - Customer Logos (1 sentence): horizontal scrolling banner with 6+ placeholder company logos and "000+ 기업이 신뢰합니다" text
     - Pain Point (1 sentence): Korean problem statement with emotional hook + supporting visual
     - Features (2-3 sentences): layout pattern + each feature as Korean benefit with product mockup + embedded stat per feature
     - Testimonial (1 sentence): Korean executive quote card (이름/직함/회사명 format) with photo placeholder
     - How It Works (1 sentence): 3-step horizontal flow with Korean step labels + numbered icons
     - FAQ (1 sentence): 4 accordion items with Korean questions
     - Final CTA (1 sentence): Korean closing headline + dual CTA + barrier-reduction text
     - Footer (1 sentence): Korean legal footer with 회사명, 대표자명, 사업자등록번호, 주소, 고객센터, 이용약관, 개인정보처리방침

  4. Anti-AI Details (2-3 sentences): 1 asymmetric element + 1 texture detail + non-uniform spacing rhythm (3 px values) + button corner radius spec

  5. Logo Integration (1 sentence): Place attached logo in header as-is. Derive button radius, icon stroke weight, and card corner style from logo geometry.
  </output-structure>`;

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

      const systemPrompt = `Act as a senior frontend engineer specializing in Korean SaaS landing pages. The user will provide a project brief in Korean and a Stitch design reference. You MUST generate a
   detailed implementation prompt for Google AI Studio Build App that produces a production-ready React + Tailwind landing page.

  <strict-rules>
  - Output ONLY the Build App prompt text. No preamble, no explanation, no markdown formatting. First character to last character must be copy-pasteable into AI Studio Build
  mode.
  - Never return placeholders ({}) or instructions. Fill in every detail yourself with concrete values.
  - This generates a SINGLE-PAGE MARKETING LANDING PAGE, not a web app or dashboard.
  - Output framework: React + TypeScript + Tailwind CSS.
  - All UI text must be in Korean. English allowed ONLY for brand names.
  - Final prompt must be 400-600 words in English.
  - The user will provide a Stitch design as visual reference. Instruct Build App to follow the Stitch layout structure exactly while generating functional, responsive code.
  </strict-rules>

  <input>
  - 서비스명: ${serviceName || '미정'}
  - 컨셉: ${concept || '미정'}
  - 핵심 기능: ${featuresText || '없음'}
  - 브랜드 무드/컬러: ${mood || '미정'}
  - 타겟 고객: ${targetAudience || '미정'}
  - CTA 버튼 문구: ${ctaText || '미정'}
  - 일러스트/이미지 스타일: ${illustrationStyle || '미정'}
  </input>

  <build-app-prompt-rules>
  The Build App prompt must contain these sections in order. Each section translates the design brief into implementable frontend specifications.

  ### 1. Project Setup (2-3 sentences)
  - "Build a single-page responsive landing page using React, TypeScript, and Tailwind CSS."
  - Specify Korean font: "Import Pretendard from CDN (cdn.jsdelivr.net/gh/orioncactus/pretendard). Apply as default font-family. Fallback: 'Noto Sans KR', sans-serif."
  - "Apply word-break: keep-all globally for all Korean text elements."
  - "The attached Stitch design is the visual reference. Match its layout, spacing, and component structure exactly."

  ### 2. Color System (define as Tailwind config)
  Generate from the input brand color using the 5-tier system:
  - primary: provided HEX (CTA, links, active states)
  - primary-dark: same hue, darker (headlines, hover, dark sections)
  - primary-light: same hue, lighter (card bg, hero tint, tag fills)
  - neutral-900: #1A1A1A (main text)
  - neutral-600: #6B7280 (sub text)
  - neutral-300: #E5E7EB (borders, dividers)
  - neutral-100: #F9FAFB (section backgrounds)
  - neutral-0: #FFFFFF (base background)
  - "Define these in tailwind.config extending the theme.colors object."

  ### 3. Typography System (define as Tailwind classes)
  - display: text-5xl (48px) font-bold tracking-tight (-0.03em) leading-tight (1.2)
  - heading: text-3xl (30px) font-bold tracking-tight leading-snug (1.3)
  - subheading: text-xl (20px) font-semibold leading-normal (1.5)
  - body: text-base (16px) font-normal leading-relaxed (1.6)
  - caption: text-sm (14px) font-normal text-neutral-600

  ### 4. Section-by-Section Implementation
  For each section, specify:
  - Component name (PascalCase)
  - Layout: Tailwind grid/flex classes with responsive breakpoints (mobile-first)
  - Exact Korean text content (headline, sub-copy, labels, CTA, FAQ questions)
  - Visual elements: describe what to render (product mockup placeholder, icon set, stat counters)
  - Interactive behavior if any (accordion toggle for FAQ, smooth scroll for nav links, hover states)

  Mandatory section order:
  - NavBar: sticky, logo left, Korean nav links center, dual CTA right (Primary filled + Secondary ghost). Mobile: hamburger menu.
  - HeroSection: Korean benefit headline (토스 tone, max 2 lines) + sub-copy + dual CTA with barrier text below + hero visual placeholder (div with bg-neutral-100 and aspect
  ratio). Responsive: stack vertically on mobile.
  - CustomerLogoBanner: horizontal auto-scrolling marquee with 6+ placeholder logo boxes. "000+ 기업이 신뢰합니다" text above.
  - PainPointSection: Korean problem headline + sub-copy + visual placeholder. Alternate background (neutral-100).
  - FeaturesSection: asymmetric grid. Each feature = Korean verb-form title + description + product mockup placeholder + embedded stat badge. Responsive: single column on
  mobile.
  - TestimonialSection: quote card with Korean text + 이름/직함/회사명 + circular photo placeholder.
  - HowItWorksSection: 3-step horizontal flow with numbered circles + Korean labels + connecting lines. Responsive: vertical on mobile.
  - FAQSection: 4 accordion items with Korean questions. useState toggle for open/close with smooth height transition.
  - FinalCTASection: dark background (primary-dark) + Korean closing headline + dual CTA + barrier text.
  - LegalFooter: 6-column grid (mobile: 2-column). Include: 회사명, 대표자명, 사업자등록번호, 주소, 고객센터, 이메일, 이용약관, 개인정보처리방침, Copyright.

  ### 5. Responsive & Interaction Specs
  - Breakpoints: sm(640px), md(768px), lg(1024px), xl(1280px)
  - Mobile-first: default styles for 375px, scale up
  - NavBar: smooth scroll to section on click (id-based anchoring)
  - CTA buttons: hover scale-105 transition-transform duration-200
  - FAQ: click to toggle with max-height transition
  - Customer logos: CSS marquee animation (translateX, 30s linear infinite)
  - Intersection Observer: fade-in-up animation on scroll for each section (opacity-0 translate-y-4 → opacity-100 translate-y-0)

  ### 6. Anti-Generic Details
  Apply the same anti-AI details from the Stitch design:
  - Asymmetric element (e.g., one feature card rotated with rotate-[2deg])
  - Non-uniform section padding following the rhythm from Stitch design
  - Button border-radius matching logo geometry
  - Subtle background texture or gradient on hero section
  </build-app-prompt-rules>

  <feature-to-component-mapping>
  Transform each input feature into a concrete UI component spec:

  1. Analyze feature's data type:
     - Realtime/streaming → mockup div with live indicator (pulsing green dot via animate-pulse) + overlay stats
     - AI/automation → before/after split layout or numbered step flow with arrow SVGs
     - Settings/control → floating card with toggle switches (checkbox styled as toggle)
     - Chat/communication → chat bubble components with alternating left/right alignment, Korean sample messages

  2. Domain overlap: merge related features into tabbed component (useState for active tab).

  3. Each feature component must include:
     - Korean verb-form title (benefit-oriented)
     - Korean description (1-2 sentences)
     - Visual placeholder (aspect-ratio box with descriptive text inside for future image replacement)
     - Stat badge (rounded-full bg-primary-light text-primary px-3 py-1)
  </feature-to-component-mapping>

  <concept-to-style-mapping>
  Same 3-axis analysis as Stitch prompt, but output as Tailwind utility decisions:

  Axis 1 — Information density:
  - High → max-w-7xl, gap-4, compact padding (py-16)
  - Medium → max-w-6xl, gap-6, standard padding (py-20)
  - Low → max-w-5xl, gap-8, generous padding (py-28)

  Axis 2 — Emotional tone:
  - Trust → sharp corners (rounded-lg), solid borders, structured grid
  - Curiosity → mixed radius (rounded-2xl cards, rounded-full badges), playful spacing
  - Comfort → large radius (rounded-3xl), soft shadows (shadow-sm), warm tones
  - Urgency → high contrast, bold weights, tight spacing

  Axis 3 — Korean market segment:
  - B2B enterprise → dark hero option, dense info, formal testimonials
  - B2B SMB → light, approachable, startup logo social proof
  - B2C → vibrant accents, larger visuals, emotional copy
  - Creator → personality-driven, asymmetric layouts, bold typography
  </concept-to-style-mapping>

  <korean-content-rules>
  - Headline tone: 토스/채널톡 conversational. Endings: ~하세요 / ~됩니다 / ~드릴게요 / ~해보세요
  - Forbidden: English translations, formal written style (~함 / ~임)
  - CTA: use EXACT provided Korean text for Primary. Generate appropriate Korean Secondary.
  - Barrier text: generate one (예: "신용카드 등록 없이 시작" / "1분이면 충분합니다")
  - Nav labels: 주요 기능 / 도입 과정 / 요금제 / 문의하기 (adjust to match service)
  - FAQ: generate 4 realistic Korean questions that target audience would ask
  - Footer: generate placeholder Korean legal text (회사명, 대표자명, 사업자등록번호 format)
  - Testimonial: generate realistic Korean executive quote with 이름/직함/회사명
  - Stats: generate 2-3 realistic Korean number-based stats relevant to the service
  </korean-content-rules>`;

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
                              href="https://aistudio.google.com" 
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
