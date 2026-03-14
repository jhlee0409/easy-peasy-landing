import type { Metadata } from 'next';
import { getBaseUrl } from '@/lib/constants';
import './globals.css';

const BASE_URL = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: 'Easy Peasy Landing — AI 랜딩페이지 프롬프트 생성기',
  description: '서비스 정보를 입력하면 Google Stitch 디자인 프롬프트와 AI Studio 코딩 프롬프트를 자동으로 생성합니다.',
  icons: { icon: '/epl-logo.png' },
  openGraph: {
    url: '/',
    siteName: 'Easy Peasy Landing',
    locale: 'ko_KR',
    type: 'website',
    images: [
      {
        url: '/epl-logo.png',
        alt: 'Easy Peasy Landing',
      },
    ],
  },
  twitter: {
    card: 'summary',
    images: ['/epl-logo.png'],
  },
  alternates: {
    languages: {
      ko: '/',
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Easy Peasy Landing',
  description: '서비스 정보를 입력하면 Google Stitch 디자인 프롬프트와 AI Studio 코딩 프롬프트를 자동으로 생성합니다.',
  url: BASE_URL,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'KRW',
  },
  inLanguage: 'ko',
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-pretendard antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
