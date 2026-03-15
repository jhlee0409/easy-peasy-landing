import { NextResponse } from 'next/server';
import { adminAuth, db } from '@/lib/firebase-admin';
import { LIMITS, today } from '@/lib/config';

export const dynamic = 'force-dynamic';

function getIp(request: Request): string {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
}

export async function GET(request: Request) {
  try {
    let uid: string | null = null;
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      try {
        const decoded = await adminAuth.verifyIdToken(authHeader.slice(7));
        uid = decoded.uid;
      } catch {
        return NextResponse.json({ error: '인증 실패' }, { status: 401 });
      }
    }

    const isLoggedIn = uid !== null;
    const usageId = isLoggedIn ? uid! : `ip_${getIp(request)}`;
    const limit = isLoggedIn ? LIMITS.free : LIMITS.anonymous;

    const docId = `${usageId}_${today()}`;
    const snap = await db.collection('usage').doc(docId).get();
    const used = snap.exists ? (snap.data()?.total ?? 0) : 0;

    return NextResponse.json({ used, limit, remaining: Math.max(0, limit - used) });
  } catch (error) {
    console.error('[usage]', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
