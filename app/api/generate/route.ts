import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { adminAuth, db } from '@/lib/firebase-admin';
import type { PromptInput } from '@/lib/prompts';
import { buildStitchSystemPrompt, buildStudioSystemPrompt } from '@/lib/prompts';
import { FieldValue } from 'firebase-admin/firestore';
import { LIMITS, today } from '@/lib/config';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

function getIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

async function checkAndIncrementUsage(
  id: string,
  type: 'stitch' | 'studio',
  limit: number,
  uid: string | null,
): Promise<{ allowed: boolean; remaining: number }> {
  const docId = `${id}_${today()}`;
  const ref = db.collection('usage').doc(docId);

  return db.runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const current = snap.exists ? (snap.data()?.total ?? 0) : 0;

    if (current >= limit) {
      return { allowed: false, remaining: 0 };
    }

    if (snap.exists) {
      tx.update(ref, {
        stitch: FieldValue.increment(type === 'stitch' ? 1 : 0),
        studio: FieldValue.increment(type === 'studio' ? 1 : 0),
        total: FieldValue.increment(1),
        updatedAt: FieldValue.serverTimestamp(),
      });
    } else {
      tx.set(ref, {
        uid: uid || null,
        stitch: type === 'stitch' ? 1 : 0,
        studio: type === 'studio' ? 1 : 0,
        total: 1,
        date: today(),
        createdAt: FieldValue.serverTimestamp(),
        updatedAt: FieldValue.serverTimestamp(),
      });
    }

    return { allowed: true, remaining: limit - current - 1 };
  });
}

export async function POST(request: Request) {
  let body: { type: string; input: PromptInput };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 400 });
  }
  const { type, input } = body;

  if (type !== 'stitch' && type !== 'studio') {
    return NextResponse.json({ error: '유효하지 않은 타입입니다.' }, { status: 400 });
  }

  if (!input || !input.serviceName || !input.concept) {
    return NextResponse.json({ error: '필수 입력값이 누락되었습니다.' }, { status: 400 });
  }

  // Authenticate
  let uid: string | null = null;
  const authHeader = request.headers.get('authorization');
  if (authHeader?.startsWith('Bearer ')) {
    try {
      const token = authHeader.slice(7);
      const decoded = await adminAuth.verifyIdToken(token);
      uid = decoded.uid;

      // Upsert user document
      const userRef = db.collection('users').doc(uid);
      const userSnap = await userRef.get();
      if (userSnap.exists) {
        await userRef.update({
          email: decoded.email || null,
          displayName: decoded.name || null,
          photoURL: decoded.picture || null,
          updatedAt: FieldValue.serverTimestamp(),
        });
      } else {
        await userRef.set({
          email: decoded.email || null,
          displayName: decoded.name || null,
          photoURL: decoded.picture || null,
          plan: 'free',
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
        });
      }
    } catch {
      return NextResponse.json({ error: '인증에 실패했습니다.' }, { status: 401 });
    }
  }

  // Rate limit
  const isLoggedIn = uid !== null;
  const usageId = isLoggedIn ? uid! : `ip_${getIp(request)}`;
  const limit = isLoggedIn ? LIMITS.free : LIMITS.anonymous;
  const { allowed, remaining } = await checkAndIncrementUsage(usageId, type, limit, uid);

  if (!allowed) {
    const message = isLoggedIn
      ? '오늘 사용 한도를 초과했어요. 내일 다시 이용해주세요.'
      : '로그인하면 하루 10회까지 사용할 수 있어요.';
    return NextResponse.json(
      { error: message, needsLogin: !isLoggedIn, remaining: 0, limit },
      { status: 429 },
    );
  }

  // Generate
  const systemPrompt = type === 'stitch'
    ? buildStitchSystemPrompt(input)
    : buildStudioSystemPrompt(input);

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: systemPrompt,
    });

    return NextResponse.json({ result: response.text || '', remaining, limit });
  } catch (error) {
    console.error(`[generate/${type}]`, error);
    return NextResponse.json({ error: '프롬프트 생성에 실패했습니다.' }, { status: 500 });
  }
}
