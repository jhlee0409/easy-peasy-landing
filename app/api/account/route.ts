import { NextResponse } from 'next/server';
import { adminAuth, db } from '@/lib/firebase-admin';

export async function DELETE(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return NextResponse.json({ error: '인증이 필요합니다.' }, { status: 401 });
  }

  let uid: string;
  try {
    const decoded = await adminAuth.verifyIdToken(authHeader.slice(7));
    uid = decoded.uid;
  } catch {
    return NextResponse.json({ error: '인증에 실패했습니다.' }, { status: 401 });
  }

  try {
    // Delete user document
    await db.collection('users').doc(uid).delete();

    // Delete usage documents
    const usageSnaps = await db.collection('usage')
      .where('uid', '==', uid)
      .get();
    const batch = db.batch();
    usageSnaps.docs.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();

    // Delete Firebase Auth user
    await adminAuth.deleteUser(uid);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[account/delete]', error);
    return NextResponse.json({ error: '탈퇴 처리 중 오류가 발생했습니다.' }, { status: 500 });
  }
}
