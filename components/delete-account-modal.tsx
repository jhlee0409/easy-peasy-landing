'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { X, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { GoogleAuthProvider, reauthenticateWithPopup } from 'firebase/auth';

const REASONS = [
  '더 이상 사용하지 않아요',
  '다른 서비스를 이용하고 있어요',
  '사용 방법이 어려워요',
  '원하는 결과가 나오지 않아요',
  '개인정보가 걱정돼요',
  '기타',
] as const;

interface DeleteAccountModalProps {
  onClose: () => void;
  onToast: (message: string) => void;
}

export default function DeleteAccountModal({ onClose, onToast }: DeleteAccountModalProps) {
  const { user, deleteAccount } = useAuth();
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [step, setStep] = useState<'info' | 'processing'>('info');
  const [error, setError] = useState<string | null>(null);

  const handleDelete = async () => {
    if (!confirmed || !user) return;

    setStep('processing');
    setError(null);

    // Re-authenticate for security
    try {
      await reauthenticateWithPopup(user, new GoogleAuthProvider());
    } catch {
      setStep('info');
      setError('본인 확인에 실패했습니다. 다시 시도해주세요.');
      return;
    }

    const success = await deleteAccount();
    if (success) {
      onClose();
      onToast('회원 탈퇴가 완료되었습니다');
      setTimeout(() => onToast(''), 3000);
    } else {
      setStep('info');
      setError('탈퇴 처리 중 오류가 발생했습니다. 다시 시도해주세요.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <h2 className="text-[16px] font-semibold text-white">회원 탈퇴</h2>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-zinc-300 transition-colors p-1">
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'processing' ? (
          <div className="px-5 py-12 flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-zinc-300 rounded-full animate-spin" />
            <p className="text-[14px] text-zinc-400">탈퇴 처리 중입니다...</p>
          </div>
        ) : (
          <>
            {/* Body */}
            <div className="px-5 py-5 space-y-5">
              {/* 삭제 범위 고지 */}
              <div>
                <p className="text-[14px] text-zinc-300 mb-3">
                  탈퇴 시 다음 데이터가 <span className="text-red-400 font-medium">즉시 삭제</span>되며 복구할 수 없습니다.
                </p>
                <div className="bg-zinc-800/50 border border-zinc-800 rounded-lg px-4 py-3 space-y-1.5 text-[13px] text-zinc-400">
                  <p>• 계정 정보 (이메일, 이름, 프로필)</p>
                  <p>• 서비스 이용 기록 (생성 횟수, 사용량)</p>
                  <p>• Firebase 인증 정보</p>
                </div>
              </div>

              {/* 탈퇴 사유 */}
              <div>
                <label className="text-[13px] font-medium text-zinc-400 mb-2 block">
                  탈퇴 사유 <span className="text-zinc-600">(선택)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {REASONS.map((r) => (
                    <button
                      key={r}
                      onClick={() => setReason(reason === r ? '' : r)}
                      className={`px-3 py-1.5 rounded-lg text-[13px] transition-colors ${
                        reason === r
                          ? 'bg-zinc-200 text-zinc-900 border border-zinc-300'
                          : 'bg-zinc-800 text-zinc-500 border border-zinc-700 hover:text-zinc-300'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* 확인 체크박스 */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmed}
                  onChange={(e) => setConfirmed(e.target.checked)}
                  className="mt-0.5 w-4 h-4 rounded border-zinc-600 bg-zinc-800 text-red-500 focus:ring-red-500/30 focus:ring-offset-0"
                />
                <span className="text-[13px] text-zinc-300 leading-relaxed">
                  위 내용을 확인했으며, 모든 데이터가 삭제되는 것에 동의합니다.
                  이 작업은 <span className="text-red-400 font-medium">되돌릴 수 없습니다.</span>
                </span>
              </label>

              {error && (
                <div className="text-[13px] text-red-400 bg-red-400/5 border border-red-400/10 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-zinc-800 flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 text-[14px] font-medium text-zinc-400 hover:text-zinc-200 py-2.5 rounded-lg border border-zinc-700 hover:border-zinc-600 transition-colors"
              >
                취소
              </button>
              <button
                onClick={handleDelete}
                disabled={!confirmed}
                className="flex-1 text-[14px] font-medium text-white py-2.5 rounded-lg transition-colors bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 disabled:text-zinc-600"
              >
                탈퇴하기
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
