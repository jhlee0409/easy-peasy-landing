import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Easy Peasy Landing — AI 랜딩페이지 프롬프트 생성기';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0A0A0A',
          gap: 24,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://easypeasylanding.com/epl-logo.png"
            width={72}
            height={72}
            alt=""
            style={{ borderRadius: 12 }}
          />
          <span
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: '#FFFFFF',
              letterSpacing: -1,
            }}
          >
            Easy Peasy Landing
          </span>
        </div>
        <span
          style={{
            fontSize: 26,
            color: '#A1A1AA',
            marginTop: 4,
          }}
        >
          AI 랜딩페이지 프롬프트 생성기
        </span>
        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 16,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#312E81',
              color: '#A5B4FC',
              fontSize: 20,
              fontWeight: 600,
              padding: '10px 24px',
              borderRadius: 12,
            }}
          >
            Stitch 디자인
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#701A75',
              color: '#F0ABFC',
              fontSize: 20,
              fontWeight: 600,
              padding: '10px 24px',
              borderRadius: 12,
            }}
          >
            AI Studio 코딩
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
