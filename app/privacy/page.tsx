import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: '개인정보처리방침 — Easy Peasy Landing',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-300 font-pretendard">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <Link href="/" className="text-[13px] text-zinc-500 hover:text-zinc-300 transition-colors">
          &larr; 돌아가기
        </Link>

        <h1 className="text-2xl font-bold text-white mt-8 mb-2">개인정보처리방침</h1>
        <p className="text-[13px] text-zinc-500 mb-10">시행일: 2026년 3월 15일</p>

        <div className="space-y-10 text-[14px] leading-relaxed">
          <section>
            <p>
              Easy Peasy Landing(이하 &quot;회사&quot;)은 「개인정보 보호법」 제30조에 따라 이용자의 개인정보를 보호하고
              이와 관련한 고충을 신속하고 원활하게 처리하기 위하여 다음과 같이 개인정보 처리방침을 수립·공개합니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제1조 (수집하는 개인정보의 항목 및 수집 방법)</h2>
            <p className="mb-3">회사는 서비스 제공을 위해 다음의 개인정보를 수집합니다.</p>

            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
              <div>
                <p className="text-zinc-400 text-[13px] font-medium mb-1">필수 수집 항목 (Google 로그인 시)</p>
                <p>이메일 주소, 이름, 프로필 사진 URL</p>
              </div>
              <div>
                <p className="text-zinc-400 text-[13px] font-medium mb-1">자동 수집 항목</p>
                <p>IP 주소, 서비스 이용 기록(생성 횟수, 생성 일시), 접속 로그</p>
              </div>
              <div>
                <p className="text-zinc-400 text-[13px] font-medium mb-1">수집 방법</p>
                <p>Google OAuth 2.0을 통한 소셜 로그인, 서비스 이용 과정에서 자동 생성</p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제2조 (개인정보의 수집 및 이용 목적)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>회원 식별 및 로그인 상태 관리</li>
              <li>서비스 이용 횟수 관리 (일일 사용량 제한)</li>
              <li>서비스 개선 및 통계 분석 (비식별 처리 후 활용)</li>
              <li>서비스 관련 공지사항 전달</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제3조 (개인정보의 보유 및 이용 기간)</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-zinc-400">회원 정보</span>
                <span>회원 탈퇴 시까지</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">이용 기록 (사용량)</span>
                <span>생성일로부터 90일</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">접속 로그</span>
                <span>3개월 (통신비밀보호법)</span>
              </div>
            </div>
            <p className="mt-3 text-[13px] text-zinc-500">
              보유 기간 경과 또는 처리 목적 달성 시 지체 없이 파기합니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제4조 (개인정보의 파기 절차 및 방법)</h2>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>파기 절차: 보유 기간이 경과하거나 처리 목적이 달성된 개인정보는 별도의 DB로 옮겨져 내부 방침 및 관련 법령에 따라 일정 기간 저장된 후 파기됩니다.</li>
              <li>파기 방법: 전자적 파일 형태의 개인정보는 기록을 재생할 수 없도록 기술적 방법을 사용하여 삭제합니다.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제5조 (개인정보의 제3자 제공)</h2>
            <p>
              회사는 이용자의 개인정보를 제2조에서 명시한 목적 범위 내에서만 처리하며, 이용자의 사전 동의 없이 제3자에게 제공하지 않습니다.
              단, 다음의 경우에는 예외로 합니다.
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 mt-2">
              <li>이용자가 사전에 동의한 경우</li>
              <li>법령의 규정에 의하거나 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제6조 (개인정보 처리의 위탁)</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-zinc-400">수탁업체</span>
                <span>Google LLC (Firebase)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">위탁 업무</span>
                <span>인증 처리, 데이터 저장 및 호스팅</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">보관 국가</span>
                <span>미국 (Google Cloud)</span>
              </div>
            </div>
            <p className="mt-3 text-[13px] text-zinc-500">
              위탁 계약 시 개인정보 보호 관련 법규의 준수, 개인정보 보호 및 비밀 유지, 제3자 제공 금지, 사고 시 손해배상 책임 등을 명확히 규정합니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제7조 (개인정보의 국외 이전)</h2>
            <p>
              회사는 서비스 제공(이용자와의 계약 이행)을 위해 Firebase(Google LLC)에 개인정보의 처리위탁·보관을 하고 있으며,
              이에 따라 개인정보가 미국 소재 Google Cloud 서버에 저장됩니다(「개인정보 보호법」 제28조의8 제1항 제3호에 근거).
            </p>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-2 mt-3">
              <div className="flex justify-between">
                <span className="text-zinc-400">이전 받는 자</span>
                <span>Google LLC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">이전 목적</span>
                <span>인증 처리, 데이터 저장 (계약 이행)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">이전 국가</span>
                <span>미국</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">이전 항목</span>
                <span>이메일, 이름, 프로필 사진, 이용 기록</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">보유 기간</span>
                <span>회원 탈퇴 시 또는 위탁 계약 종료 시</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">법적 근거</span>
                <span>제28조의8 제1항 제3호</span>
              </div>
            </div>
            <p className="mt-3 text-[13px] text-zinc-500">
              Google LLC는 SOC 2, ISO 27001 인증을 보유하고 있으며, 이전되는 개인정보에 대해 국내법과 동등한 수준의 보호 조치를 적용합니다.
              이용자는 국외 이전에 대해 거부할 권리가 있으며, 거부 시 Google 로그인 기반 서비스 이용이 제한될 수 있습니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제8조 (이용자의 권리와 행사 방법)</h2>
            <p>이용자(또는 법정대리인)는 언제든지 다음의 권리를 행사할 수 있습니다.</p>
            <ol className="list-decimal pl-5 space-y-1.5 mt-2">
              <li>개인정보 열람 요구</li>
              <li>오류 등이 있을 경우 정정 요구</li>
              <li>삭제 요구</li>
              <li>처리 정지 요구</li>
            </ol>
            <p className="mt-3">
              위 권리 행사는 <a href="mailto:relee6203@gmail.com" className="text-zinc-400 hover:text-zinc-200 transition-colors underline">relee6203@gmail.com</a>으로 요청하시면 지체 없이 처리합니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제9조 (개인정보의 안전성 확보 조치)</h2>
            <p>회사는 개인정보의 안전성 확보를 위해 다음과 같은 조치를 취합니다.</p>
            <ol className="list-decimal pl-5 space-y-1.5 mt-2">
              <li>개인정보의 암호화: 전송 구간 SSL/TLS 암호화, Firebase 저장 데이터 암호화</li>
              <li>접근 권한 관리: 개인정보 처리 시스템에 대한 접근 권한을 최소한의 인원으로 제한</li>
              <li>접속 기록 보관: 개인정보 처리 시스템 접속 기록을 최소 1년 이상 보관·관리</li>
            </ol>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제10조 (쿠키의 사용)</h2>
            <p>
              회사는 별도의 쿠키를 설치·운영하지 않습니다. Firebase Authentication은 브라우저의 IndexedDB를 사용하여
              인증 상태를 유지하며, 이는 이용자가 브라우저 데이터를 삭제하여 제거할 수 있습니다.
            </p>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제11조 (개인정보 보호책임자)</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-zinc-400">담당자</span>
                <span>개인정보 보호책임자</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">이메일</span>
                <span>relee6203@gmail.com</span>
              </div>
            </div>
            <p className="mt-3 text-[13px] text-zinc-500">
              개인정보 처리에 관한 불만이나 피해구제는 아래 기관에 문의하실 수 있습니다.
            </p>
            <ul className="mt-2 space-y-1 text-[13px] text-zinc-500">
              <li>개인정보침해 신고센터: (국번없이) 118, privacy.kisa.or.kr</li>
              <li>개인정보 분쟁조정위원회: 1833-6972, kopico.go.kr</li>
              <li>대검찰청 사이버수사과: (국번없이) 1301, spo.go.kr</li>
              <li>경찰청 사이버안전국: (국번없이) 182, cyberbureau.police.go.kr</li>
            </ul>
          </section>

          <section>
            <h2 className="text-[16px] font-semibold text-white mb-3">제12조 (고지 의무)</h2>
            <p>
              본 개인정보처리방침이 변경되는 경우 시행일 7일 전부터 서비스 내 공지사항을 통해 변경 사항을 안내합니다.
            </p>
          </section>

          <section className="border-t border-zinc-800 pt-8">
            <p className="text-[13px] text-zinc-500">
              문의: <a href="mailto:relee6203@gmail.com" className="text-zinc-400 hover:text-zinc-200 transition-colors">relee6203@gmail.com</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
