import Image from 'next/image';

export default function Header() {
  return (
    <header className="h-12 border-b border-zinc-800 bg-[#0A0A0A] flex items-center px-5 shrink-0">
      <div className="flex items-center gap-2.5">
        <Image src="/epl-logo.png" alt="Easy Peasy Landing" width={28} height={28} className="rounded object-contain" />
        <span className="text-[15px] font-semibold text-white">Easy Peasy Landing</span>
        <span className="text-[13px] text-zinc-500 hidden sm:inline">— AI 랜딩페이지 프롬프트 생성기</span>
      </div>
    </header>
  );
}
