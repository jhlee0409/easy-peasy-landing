'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';

interface FooterProps {
  onToast: (message: string) => void;
}

export default function Footer({ onToast }: FooterProps) {
  const { user, deleteAccount } = useAuth();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }

    setDeleting(true);
    const success = await deleteAccount();
    setDeleting(false);
    setConfirmDelete(false);

    if (success) {
      onToast('회원 탈퇴가 완료되었습니다');
      setTimeout(() => onToast(''), 3000);
    } else {
      onToast('탈퇴 처리 중 오류가 발생했습니다');
      setTimeout(() => onToast(''), 3000);
    }
  };

  return (
    <footer className="border-t border-zinc-800 bg-[#0A0A0A] px-5 py-2.5 shrink-0">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
        <div className="flex items-center flex-wrap gap-x-3 gap-y-1 text-[12px] text-zinc-600">
          <Link href="/terms" className="hover:text-zinc-400 transition-colors">이용약관</Link>
          <span className="hidden sm:inline">·</span>
          <Link href="/privacy" className="hover:text-zinc-400 transition-colors">개인정보처리방침</Link>
          <span className="hidden sm:inline">·</span>
          <a href="mailto:relee6203@gmail.com" className="hover:text-zinc-400 transition-colors">문의</a>
          {user && (
            <>
              <span className="hidden sm:inline">·</span>
              <button
                onClick={handleDelete}
                disabled={deleting}
                className={`transition-colors ${
                  confirmDelete
                    ? 'text-red-400 font-medium'
                    : 'hover:text-zinc-400'
                }`}
              >
                {deleting ? '처리 중...' : confirmDelete ? '정말 탈퇴하시겠습니까?' : '회원탈퇴'}
              </button>
            </>
          )}
        </div>
        <div className="text-[11px] text-zinc-700">
          &copy; {new Date().getFullYear()} Easy Peasy Landing
        </div>
      </div>
    </footer>
  );
}
