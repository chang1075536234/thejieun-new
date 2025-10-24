import type { Metadata } from 'next'
import { Noto_Sans_KR } from 'next/font/google'
import './globals.css'

const notoSansKR = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://xn--9m1bv19a3yb.com'),
  title: {
    default: '더지은복지회',
    template: '%s | 더지은복지회'
  },
  description: '더지은복지회는 지역사회를 위한 다양한 복지 서비스를 제공합니다. 노인복지, 아동복지, 장애인복지 등 더 나은 세상을 만들어갑니다.',
  keywords: ['더지은복지회', '복지', '사회복지', '노인복지', '아동복지', '지역복지'],
  authors: [{ name: '더지은복지회' }],
  creator: '더지은복지회',
  publisher: '더지은복지회',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://xn--9m1bv19a3yb.com/',
    title: '더지은복지회',
    siteName: '더지은복지회',
    description: '더지은복지회는 지역사회를 위한 다양한 복지 서비스를 제공합니다. 노인복지, 아동복지, 장애인복지 등 더 나은 세상을 만들어갑니다.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '더지은복지회 - 지역사회와 함께하는 복지',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '더지은복지회',
    description: '더지은복지회는 지역사회를 위한 다양한 복지 서비스를 제공합니다.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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

