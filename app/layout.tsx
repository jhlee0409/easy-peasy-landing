import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Easy Peasy Landing — AI 랜딩페이지 프롬프트 생성기',
  description: '서비스 정보를 입력하면 Google Stitch 디자인 프롬프트와 AI Studio 코딩 프롬프트를 자동으로 생성합니다.',
  icons: { icon: '/epl-logo.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="font-pretendard antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
