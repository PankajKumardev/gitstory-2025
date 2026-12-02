import type { Metadata, Viewport } from 'next'
import { STORY_YEAR } from '@/lib/storyYear'
import { Analytics } from '@vercel/analytics/next'
import { Instrument_Serif, Inter_Tight, Space_Mono } from 'next/font/google'
import { SessionProvider } from '@/components/providers/SessionProvider'
import { ThemeProvider } from '@/context/ThemeContext'
import './globals.css'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-instrument-serif',
})

const interTight = Inter_Tight({
  weight: 'variable',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter-tight',
})

const spaceMono = Space_Mono({
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-mono',
})

const siteUrl = 'https://gitstory.pankajk.tech'
const title = `GitStory ${STORY_YEAR} | GitHub Wrapped & GitLab Year in Review`
const description = `Turn your ${STORY_YEAR} GitHub or GitLab activity into a 13-slide story. Revisit your top projects, languages and longest streak, then save your personal film poster.`
const preview = {
  url: `${siteUrl}/card.png?v=${STORY_YEAR}-film-strip`,
  width: 1200,
  height: 630,
  alt: `GitStory ${STORY_YEAR}. Your year in code, beside a curling blue-silver film strip.`,
  type: 'image/png',
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: 'GitStory',
  manifest: '/manifest.json',
  authors: [{ name: 'GitStory', url: 'https://gitstory.pankajk.tech' }],
  creator: 'GitStory',
  publisher: 'GitStory',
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
  openGraph: {
    type: 'website',
    url: siteUrl,
    title,
    description,
    siteName: 'GitStory',
    locale: 'en_US',
    images: [preview],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [preview],
    creator: '@pankajkumar_dev',
    site: '@pankajkumar_dev',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'GitStory',
  },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '32x32', type: 'image/x-icon' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: [
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
  },
  alternates: {
    canonical: siteUrl,
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0a0a0a',
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: `GitStory ${STORY_YEAR}`,
  description,
  url: siteUrl,
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
  },
  author: {
    '@type': 'Person',
    name: 'Pankaj Kumar',
    url: 'https://twitter.com/pankajkumar_dev',
  },
  image: preview.url,
  featureList: [
    'GitHub and GitLab year in review',
    'Contribution Statistics',
    'Language Analytics',
    'Repository Insights',
    'Cinematic Animations',
    'Downloadable Poster',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${instrumentSerif.variable} ${interTight.variable} ${spaceMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('gitstory-theme');
                  if (theme === 'light' || (!theme && window.matchMedia('(prefers-color-scheme: light)').matches)) {
                    document.documentElement.classList.remove('dark');
                    document.documentElement.classList.add('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <SessionProvider>
          <ThemeProvider>
            <Analytics />
            {children}
          </ThemeProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
