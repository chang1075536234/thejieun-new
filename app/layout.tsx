import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import './globals.css'

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: '더지은 복지회',
  description: '더지은복지회 공식 홈페이지',
  openGraph: {
    type: 'website',
    title: '더지은복지회',
    siteName: '더지은복지회',
    description: '더지은복지회 공식 홈페이지',
    images: [
      {
        url: 'https://더지은.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '더지은복지회',
      },
    ],
    url: 'https://xn--9m1bv19a3yb.com/',
  },
  twitter: {
    card: 'summary_large_image',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko" className={notoSansKR.className}>
      <body>{children}</body>
    </html>
  )
}

