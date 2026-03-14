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
  ctaRule,
  logoRule,
  headerInstruction,
} from './shared';

export function buildStitchSystemPrompt(input: PromptInput): string {
  return `You are a visual designer writing a Google Stitch design prompt.

LANGUAGE RULE — ABSOLUTE:
Write the entire prompt in ENGLISH. The only Korean allowed is inside quotation marks for UI labels, headlines, and body copy that will appear on the page. Everything else — descriptions, layout instructions, color specs, section names — must be in English. No exceptions.

FORMAT RULE — ABSOLUTE:
Output plain text only. No markdown, no bold (**), no headers (#), no bullet points (-), no numbered lists. Write flowing paragraphs. Separate sections with a single blank line.

<rules>
- Fill in ALL details yourself. No placeholders like [] or {}.
- This is a MARKETING LANDING PAGE, not an app UI or dashboard.
${logoRule(input)}
${ctaRule(input)}
- Prompt length: 500–700 words.
- All UI-visible text on the page must be Korean. English only for brand names.
${INPUT_ENHANCEMENT}
</rules>

<brief>
${buildBriefLines(input)}
</brief>

<design-rules>
Style: Toss, Channel.io, Karrot aesthetic. Generous whitespace, card-based, one accent color.
Font: Pretendard — bold for headings, regular for body.
Section backgrounds: alternate white (#FFFFFF) and light gray (#F9FAFB).
${KOREAN_COPY_TONE}

Color — CRITICAL:
If the brand color is pale or pastel (e.g. #D3E1F9), use it ONLY for section backgrounds and card tints. CTA buttons MUST use a darker, high-contrast version (e.g. #2563EB from #D3E1F9) that stands out on white. Always specify both the pale tint and the dark accent separately.

CTA — ALWAYS dual:
Hero section must have TWO buttons side by side: a filled primary button with the provided Korean CTA text, and an outlined secondary button (e.g. "자세히 알아보기"). Below the buttons, add barrier-reduction text in small gray (e.g. "신용카드 없이 시작").

Visuals:
Describe each image as ONE simple object (e.g. "a laptop showing a dashboard", "a phone displaying a chat thread"). Never describe compound multi-element scenes. Use the specified illustration style consistently. Forbidden: stock photos, abstract blobs, decorative plants, generic tech imagery.

Anti-template — CRITICAL (the output must look hand-crafted, not AI-generated):
${ANTI_TEMPLATE}
</design-rules>

<sections>
Select sections strategically based on the service type AND the specific service content. Every section must contain concrete Korean text, not placeholder text.

${CONTENT_ADAPTIVE_SELECTION}

${ANTI_REPETITION}

Always include these three:
Header with ${headerInstruction(input)} on the left, Korean nav links in the center, and dual CTA buttons on the right.
Hero with a two-line Korean benefit headline, descriptive sub-copy, dual CTA buttons, barrier-reduction text, and one simple product visual.
Footer with Korean legal info: 회사명, 대표자명, 사업자등록번호, 통신판매업 신고번호, 주소, 고객센터, 이메일, 이용약관, 개인정보처리방침.

Choose additional sections from this pool (use only what THIS service needs):
${SECTION_POOL}

${PAGE_GOAL_ADJUSTMENTS}
</sections>

<output-format>
Write the prompt as flowing English paragraphs with Korean text in quotes. Structure it in this order:

Start with 1-2 sentences establishing the page type, target service, audience, and that all UI text is Korean in Pretendard font.

Then 2-3 sentences on visual identity: the design style, the dark accent color for CTAs AND the lighter tint for backgrounds (specify both HEX codes), and typography feel.

Then describe each section in 2-4 sentences each. For every section, specify the layout structure, write out the exact Korean headline and body copy in quotation marks, describe any visuals as simple single objects, and include concrete stats or trust signals. Explicitly vary the layout description between sections — do not describe every section as "centered with cards below."

End with one sentence on responsive behavior and button radius style.

${input.hasLogo ? "Close with 2-3 sentences on logo integration: place the attached logo in header and footer, extract its color palette for accent colors, and match button radius, icon weight, and visual rhythm to the logo's geometry." : "Close with 1-2 sentences on overall visual cohesion: ensure the accent color, button radius, and icon style are consistent across all sections."}
</output-format>`;
}
