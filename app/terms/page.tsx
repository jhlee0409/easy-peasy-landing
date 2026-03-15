import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '이용약관 — Easy Peasy Landing',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-300 font-pretendard">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link href="/" className="text-[13px] text-zinc-500 hover:text-zinc-300 transition-colors">
          &larr; 돌아가기
        </Link>

        <h1 className="text-2xl font-bold text-white mt-8 mb-2">이용약관</h1>
        <p className="text-[13px] text-zinc-500 mb-10">시행일: 2026년 3월 15일</p>

        <div className="space-y-10 text-[14px] leading-relaxed">
          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제1조 (목적)</h2>
            <p>
              본 약관은 Easy Peasy Landing(이하 &quot;서비스&quot;)의 이용과 관련하여 서비스 제공자(이하 &quot;회사&quot;)와
              이용자 간의 권리, 의무 및 책임 사항을 규정함을 목적으로 합니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제2조 (정의)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>&quot;서비스&quot;란 회사가 제공하는 AI 기반 랜딩페이지 프롬프트 생성 서비스를 말합니다.</li>
              <li>&quot;이용자&quot;란 본 약관에 따라 서비스를 이용하는 자를 말합니다.</li>
              <li>&quot;회원&quot;이란 Google 계정을 통해 로그인하여 서비스를 이용하는 자를 말합니다.</li>
              <li>&quot;생성물&quot;이란 서비스를 통해 AI가 생성한 프롬프트 텍스트를 말합니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제3조 (약관의 효력 및 변경)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>본 약관은 서비스 화면에 게시하거나 기타의 방법으로 이용자에게 공지함으로써 효력을 발생합니다.</li>
              <li>회사는 관련 법령을 위배하지 않는 범위에서 본 약관을 개정할 수 있으며, 개정 시 적용일자 7일 전부터 공지합니다. 이용자에게 불리한 변경의 경우 30일 전부터 공지합니다.</li>
              <li>이용자가 변경된 약관에 동의하지 않는 경우 서비스 이용을 중단하고 탈퇴할 수 있습니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제4조 (서비스의 내용)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>회사는 이용자가 입력한 서비스 정보를 바탕으로 Google Stitch 및 Google AI Studio에서 사용할 수 있는 프롬프트를 AI를 통해 생성하는 서비스를 제공합니다.</li>
              <li>서비스의 생성물은 Google Gemini AI 모델을 활용하여 자동으로 생성됩니다. 이용자는 생성물이 AI에 의해 생성된 결과물임을 인지하고 이용하여야 합니다.</li>
              <li>비회원은 1일 3회, 회원은 1일 10회까지 프롬프트를 생성할 수 있으며, 회사는 이 제한을 변경할 수 있습니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제5조 (AI 생성물에 관한 고지)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>본 서비스의 모든 생성물은 인공지능(AI)에 의해 자동 생성된 결과물입니다(「인공지능 발전과 신뢰 기반 조성 등에 관한 기본법」에 따른 고지).</li>
              <li>생성물의 정확성, 완전성, 적합성을 보증하지 않으며, 생성물을 상업적으로 활용할 경우 이용자가 내용을 검토하고 수정할 책임이 있습니다.</li>
              <li>생성물에 대한 저작권 등 지식재산권 관련 사항은 관련 법령에 따릅니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제6조 (회원가입 및 계정)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>회원가입은 Google 계정을 통한 소셜 로그인으로 이루어집니다.</li>
              <li>이용자는 정확한 정보를 제공하여야 하며, 타인의 계정을 도용하여서는 안 됩니다.</li>
              <li>회원은 언제든지 서비스 내에서 탈퇴를 요청할 수 있으며, 회사는 즉시 개인정보를 파기합니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제7조 (이용자의 의무)</h2>
            <p>이용자는 다음 행위를 하여서는 안 됩니다.</p>
            <ol className="list-decimal pl-5 space-y-1.5 mt-2">
              <li>서비스를 불법적인 목적으로 이용하는 행위</li>
              <li>자동화된 수단(봇, 스크래퍼 등)을 이용하여 서비스에 접근하는 행위</li>
              <li>서비스의 정상적인 운영을 방해하는 행위</li>
              <li>타인의 개인정보를 무단으로 수집하거나 이용하는 행위</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제8조 (서비스의 중단)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>회사는 시스템 점검, 장비 교체, 기술적 장애 등의 사유로 서비스 제공을 일시적으로 중단할 수 있습니다.</li>
              <li>회사는 사업상의 이유로 서비스의 전부 또는 일부를 중단할 수 있으며, 이 경우 30일 전에 공지합니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제9조 (면책조항)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>회사는 AI 생성물의 정확성, 신뢰성, 적시성에 대해 보증하지 않습니다.</li>
              <li>이용자가 생성물을 활용하여 발생한 결과에 대해 회사는 책임을 지지 않습니다.</li>
              <li>회사는 무료로 제공되는 서비스에 대하여 관련 법령에 특별한 규정이 없는 한 책임을 지지 않습니다.</li>
              <li>천재지변, 전쟁, 기간통신사업자의 서비스 중지 등 불가항력으로 인한 서비스 중단에 대해 책임을 지지 않습니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제10조 (준거법 및 관할)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>본 약관은 대한민국 법률에 따라 해석됩니다.</li>
              <li>서비스 이용과 관련하여 분쟁이 발생한 경우 회사 소재지 관할 법원을 전속 관할로 합니다.</li>
            </ol>
          </section>

          <section className="border-t border-zinc-800 pt-8">
            <p className="text-[13px] text-zinc-500">
              본 약관에 대한 문의: <a href="mailto:relee6203@gmail.com" className="text-zinc-400 hover:text-zinc-200 transition-colors">relee6203@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
