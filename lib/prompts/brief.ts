import type { PromptInput } from './types';

export function formatFeatures(features: string[]): string {
  const filtered = features.filter(f => f.trim() !== '');
  if (filtered.length === 0) return '';
  return filtered.map((f, i) => `${i + 1}. ${f}`).join('\n');
}

export function buildBriefLines(input: PromptInput, includeAdditional = false): string {
  const lines: string[] = [];
  lines.push(`Service name: ${input.serviceName}`);
  lines.push(`One-line concept: ${input.concept}`);
  if (input.detailedDescription) lines.push(`Detailed description: ${input.detailedDescription}`);
  const features = formatFeatures(input.features);
  if (features) lines.push(`Key features:\n${features}`);
  if (input.mood) lines.push(`Brand mood/color: ${input.mood}`);
  if (input.targetAudience) lines.push(`Target audience: ${input.targetAudience}`);
  if (input.ctaText) lines.push(`CTA button label: ${input.ctaText}`);
  if (input.illustrationStyle) lines.push(`Illustration style: ${input.illustrationStyle}`);
  if (input.serviceType) lines.push(`Service type: ${input.serviceType}`);
  if (input.pageGoal) lines.push(`Page goal: ${input.pageGoal}`);
  if (includeAdditional && input.additionalRequests) lines.push(`Additional requests: ${input.additionalRequests}`);
  return lines.join('\n');
}
