import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Fraunces, Geist } from 'next/font/google'
import './globals.css'

const geist = Geist({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-geist',
  display: 'swap',
})

const fraunces = Fraunces({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://alfamarine.az'),
  title: {
    default: 'AlfaMarine — Dalğıc, nizə ovu və dəniz avadanlığı | Bakı',
    template: '%s | AlfaMarine',
  },
  description:
    'AlfaMarine — Beuchat brendinin Azərbaycanda rəsmi distributoru. Dalğıc kostyumları, nizə ovu, maska, üzgəc, skuba, üzgüçülük, xilasedici vasitələr və qayıq mühərrikləri.',
  keywords: [
    'AlfaMarine',
    'Beuchat',
    'dalğıc kostyumu',
    'nizə ovu',
    'üzgəc',
    'qayıq mühərriki',
    'Bakı',
  ],
  openGraph: {
    title: 'AlfaMarine — Dənizə hazır ol',
    description:
      'Beuchat-ın Azərbaycandakı rəsmi distributoru. Peşəkar dalğıc və dəniz avadanlığı.',
    url: 'https://alfamarine.az',
    siteName: 'AlfaMarine',
    locale: 'az_AZ',
    type: 'website',
    images: [{ url: '/images/hero-1.jpg', width: 1497, height: 824 }],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8f5ef',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="az" className={`${geist.variable} ${fraunces.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
