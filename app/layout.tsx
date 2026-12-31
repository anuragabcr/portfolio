import './globals.css'
import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'

const siteTitle = 'Anurag Kumar | GenAI & Data'
const siteDescription =
  'Anurag Kumar is a Staff, Data & Analytics professional at EY, building agentic AI, RAG systems, and production data products.'

export const metadata: Metadata = {
  metadataBase: new URL('https://anuragkumar.vercel.app'),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Anurag Kumar Portfolio',
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
