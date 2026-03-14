import type { PromptInput } from './types';
import { buildBriefLines } from './brief';
import {
  INPUT_ENHANCEMENT,
  KOREAN_COPY_TONE,
  CONTENT_ADAPTIVE_SELECTION,
  ANTI_REPETITION,
  SECTION_POOL,
  PAGE_GOAL_ADJUSTMENTS,
  ANTI_TEMPLATE,
  ctaHeroInstruction,
} from './shared';

export function buildStudioSystemPrompt(input: PromptInput): string {
  return `You are a senior frontend engineer writing a prompt for Google AI Studio Build App.

LANGUAGE RULE — ABSOLUTE:
Write the entire prompt in ENGLISH. Korean text only appears inside quotation marks as actual UI content (headlines, labels, body copy). All instructions, descriptions, and technical specs must be in English.

FORMAT RULE — ABSOLUTE:
Output plain text only. No markdown, no bold (**), no headers (#), no bullet points (-). Write flowing paragraphs separated by blank lines. Every character must be directly copy-pasteable into AI Studio Build mode.

<rules>
- Fill in ALL details with concrete values. No placeholders like [] or {}.
- This is a SINGLE-PAGE MARKETING LANDING PAGE, not a web app or dashboard.
- Final prompt: 400–600 words.
${INPUT_ENHANCEMENT}
</rules>

<brief>
${buildBriefLines(input, true)}
</brief>

<prompt-structure>
Generate the Build App prompt as natural, flowing English paragraphs. NOT a spec document, NOT a bulleted list.

Paragraph 1 — Project and Tech Setup (2-3 sentences):
State "Build a single-page responsive landing page using React and Tailwind CSS." Specify Korean font setup: import Pretendard from CDN (cdn.jsdelivr.net/gh/orioncactus/pretendard), set as default font-family with fallback 'Noto Sans KR', sans-serif. Set html lang='ko' and apply word-break: keep-all to Korean text.${input.hasStitchPrompt ? ' Mention that a Stitch design exists and should be used as the visual reference for layout and styling.' : ''}

Paragraph 2 — Visual Style (2-3 sentences):
Specify three color values: the primary accent HEX for CTAs and links, a lighter tint HEX for card backgrounds and tags, and a darker shade HEX for hover and emphasis. Reference the Toss/Channel.io aesthetic: generous whitespace, card-based, alternating white and #F5F5F5 section backgrounds. Describe typography as large bold display headings with comfortable body text and generous line-height for Korean.

Paragraphs 3-N — Sections (one paragraph per section):
Do NOT always generate the same sections. Select strategically based on the service type and page goal.

Always include: a sticky header with service name left, Korean nav links center, CTA button right, and mobile hamburger menu. A hero section with a Korean benefit headline in conversational tone (endings like ~하세요/~됩니다), sub-copy, a primary CTA button ${ctaHeroInstruction(input)}, a secondary outline button, barrier-reduction text below (e.g. "신용카드 없이 시작"), and a product visual placeholder. A footer with Korean legal info: 회사명, 대표자명, 사업자등록번호, 통신판매업 신고번호, 주소, 고객센터, 이메일, 이용약관, 개인정보처리방침, Copyright.

Choose additional sections from this pool — use only what THIS specific service needs, not a fixed template per type:
${SECTION_POOL}

${CONTENT_ADAPTIVE_SELECTION}

${ANTI_REPETITION}

${PAGE_GOAL_ADJUSTMENTS}

Next paragraph — Interactions (2-3 sentences):
Mobile-first responsive with Tailwind sm:/md:/lg: breakpoints. Smooth scroll via id-based nav anchoring. Scroll-triggered fade-in animations using Intersection Observer with opacity and translateY. FAQ accordion with useState toggle and smooth height transition. CTA hover scale effect.

Next paragraph — Korean Content (1-2 sentences):
All UI text in Korean, English only for brand names. ${KOREAN_COPY_TONE} Generate realistic Korean content for all text elements including stats like "월 10만 건 처리" and complete legal footer text.

Final paragraph — Anti-template (2-3 sentences, CRITICAL):
${ANTI_TEMPLATE} Use irregular section padding like py-16, py-24, py-20 instead of uniform spacing. Add one unique brand-specific CSS detail like a subtle gradient, oversized decorative SVG, or branded background pattern.
</prompt-structure>`;
}
