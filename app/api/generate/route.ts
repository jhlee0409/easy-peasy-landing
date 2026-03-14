import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import type { PromptInput } from '@/lib/prompts';
import { buildStitchSystemPrompt } from '@/lib/prompts';
import { buildStudioSystemPrompt } from '@/lib/prompts';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request: Request) {
  const body = await request.json() as { type: 'stitch' | 'studio'; input: PromptInput };
  const { type, input } = body;

  if (!type || !input || !input.serviceName || !input.concept) {
    return NextResponse.json({ error: '필수 입력값이 누락되었습니다.' }, { status: 400 });
  }

  const systemPrompt = type === 'stitch'
    ? buildStitchSystemPrompt(input)
    : buildStudioSystemPrompt(input);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: systemPrompt,
    });

    return NextResponse.json({ result: response.text || '' });
  } catch (error) {
    console.error(`[generate/${type}]`, error);
    return NextResponse.json({ error: '프롬프트 생성에 실패했습니다.' }, { status: 500 });
  }
}
