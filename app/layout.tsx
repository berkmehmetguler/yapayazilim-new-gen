import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YAPAYAZILIM - Yapay Zeka Çözümleri',
  description: 'İşletmenizi yapay zeka ile dönüştürün. Akıllı çözümler, otomasyon ve veri analizi ile rekabette öne geçin.',
  keywords: 'yapay zeka, AI, makine öğrenmesi, dijital dönüşüm, iş otomasyonu, veri analizi',
  authors: [{ name: 'YAPAYAZILIM' }],
  creator: 'YAPAYAZILIM',
  publisher: 'YAPAYAZILIM',
  robots: 'index, follow',
  openGraph: {
    title: 'YAPAYAZILIM - Yapay Zeka Çözümleri',
    description: 'İşletmenizi yapay zeka ile dönüştürün. Akıllı çözümler, otomasyon ve veri analizi ile rekabette öne geçin.',
    type: 'website',
    locale: 'tr_TR',
    siteName: 'YAPAYAZILIM',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YAPAYAZILIM - Yapay Zeka Çözümleri',
    description: 'İşletmenizi yapay zeka ile dönüştürün. Akıllı çözümler, otomasyon ve veri analizi ile rekabette öne geçin.',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="tr">
      <head>
        <style>{`
html {
  font-family: ${GeistSans.style.fontFamily};
  --font-sans: ${GeistSans.variable};
  --font-mono: ${GeistMono.variable};
}
        `}</style>
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
