import type { PromptInput } from './types';

// ─── 공통 규칙 블록들 ───
// 수정 시 Stitch/Studio 양쪽에 동시 반영됨

export const INPUT_ENHANCEMENT = `- INPUT ENHANCEMENT: The user's feature descriptions and detailed description may be brief or rough. Interpret them generously — expand short feature notes into concrete, benefit-oriented descriptions with specific stats or outcomes. For example, if the user writes "자동 응답" you should describe it as a feature with response time, accuracy, or use-case detail. Do NOT change the user's intent, only enrich the expression.`;

export const KOREAN_COPY_TONE = `Korean copy tone: conversational, benefit-first. Sentence endings like ~하세요, ~됩니다, ~드릴게요. Never use formal written style (~함/~임).`;

export function ctaRule(input: PromptInput): string {
  return input.ctaText
    ? '- CTA button text: use the EXACT provided Korean text, never translate it.'
    : '- CTA button text: generate an appropriate Korean CTA button text based on the page goal and service type (e.g. "무료로 시작하기", "지금 신청하기", "데모 요청하기").';
}

export function ctaHeroInstruction(input: PromptInput): string {
  return input.ctaText
    ? 'with the exact provided Korean text'
    : 'with an appropriate Korean CTA text you generate based on the service';
}

export function logoRule(input: PromptInput): string {
  return input.hasLogo
    ? "- The user will attach a logo image separately in Stitch. Instruct Stitch to place this logo in the header and footer, and derive the page's accent color palette, icon stroke weight, and button corner radius from the logo's visual style."
    : '- No logo provided. Use the service name as text in the header. Choose a clean, modern icon or wordmark style.';
}

export function headerInstruction(input: PromptInput): string {
  return input.hasLogo ? 'the attached logo' : 'the service name as a wordmark';
}

// ─── 섹션 선택 규칙 (양쪽 공유) ───

export const CONTENT_ADAPTIVE_SELECTION = `CONTENT-ADAPTIVE SELECTION — CRITICAL:
Do NOT use a fixed section template per service type. Analyze the specific service's features, concept, and target audience to decide which sections best communicate THIS service's value. Two B2B SaaS products can have completely different page structures. Ask yourself: "What is the #1 thing that would convince this specific audience to act?" and build the page around that answer.
- If the service's main strength is ease of use → lead with How It Works, minimize trust signals.
- If the service solves a painful problem → lead with Pain Point section right after hero.
- If the service has impressive metrics or social proof → lead with Trust Bar and Testimonials.
- If the service has many powerful features → make Features the centerpiece with a large bento grid.
- If the service is simple (1-2 features) → keep the page short, skip FAQ and testimonials entirely.
- If the concept is novel or unfamiliar → add an explainer/comparison section before features.`;

export const ANTI_REPETITION = `ANTI-REPETITION:
Vary section count (5-9 sections total). Vary section ORDER — do not always follow hero → features → testimonial → CTA. Shuffle based on what matters most for THIS service. Not every page needs a FAQ. Not every page needs testimonials. Omit sections that would feel forced or generic for this specific service.`;

export const SECTION_POOL = `Features section where each card has a Korean title, a benefit-oriented description, and a concrete stat (e.g. "응답 속도 0.3초" or "정확도 99%"). For 1-2 features use alternating image-text blocks, for 3-4 use a bento grid with varied card sizes, for 5+ show the top 3 as large cards and the rest as a compact list.
Trust bar — a horizontal row of partner logos with text like "500+ 기업이 신뢰합니다". Best for B2B or services with notable clients.
Testimonial card with a Korean quote in "이름 / 직함 / 회사명" format. Skip if the service is too new for credible testimonials.
Pain point section with an emotional Korean headline. Use when the service solves a clear, relatable frustration.
How it works as a 3-step flow. Use when onboarding simplicity is a selling point.
Before/After comparison when the service replaces an existing workflow.
Pricing or plan comparison table when purchase conversion is the goal.
FAQ accordion with 3-5 questions. Only include if there are genuine questions the audience would ask.
Final CTA section with a dark or accent-colored background, a closing Korean headline, and dual CTA buttons.`;

export const PAGE_GOAL_ADJUSTMENTS = `Page goal adjustments:
For free trial — emphasize barrier text, keep forms minimal.
For demo inquiry — add more trust signals, allow a longer page.
For pre-registration — keep it minimal with hero, email capture, and value props only.
For app install — include store badges, phone mockup, keep page short.
For purchase conversion — add pricing, comparison table, and social proof.`;

export const ANTI_TEMPLATE = `Feature cards must NOT all be the same size. Make one card span two columns while others span one, or vary card heights. No two consecutive sections can share the same layout pattern — if one section uses a grid, the next must use split left-right or centered single-column. Vary vertical padding between sections using an irregular rhythm like 80px, 120px, 64px instead of uniform spacing. Mix headline alignment — some centered, some left-aligned. If using icons in feature cards, vary their visual treatment (e.g. one with a filled circle background, another with just the icon). Include one unique brand-specific visual detail like a subtle background pattern or an oversized decorative element that bleeds off the edge.`;
