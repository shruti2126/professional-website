import './globals.css'
import type { Metadata } from 'next'
import { site } from '@/content/data'

export const metadata: Metadata = {
  title: `${site.name} – ${site.role}`,
  description: site.headline,
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: `${site.name} – ${site.role}`,
    description: site.headline,
    url: '/',
    siteName: site.name,
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}

