import type { Metadata } from 'next'
import { Quicksand } from 'next/font/google'
import './globals.css'
import { NavBar } from '@/components/NavBar'
import { Footer } from '@/components/Footer'
import { Sparkles } from '@/components/Sparkles'
import { ThemeProvider } from '@/components/ThemeProvider'
import { MusicPlayer } from '@/components/MusicPlayer'

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-quicksand',
})

export const metadata: Metadata = {
  title: 'The Lunar Realm',
  description: 'A dreamy cosmic portfolio where philosophy meets feline charm.',
  keywords: ['portfolio', 'blog', 'cosmic', 'nail charms', 'feline', 'philosophy'],
  openGraph: {
    title: 'The Lunar Realm',
    description: 'A dreamy cosmic portfolio where philosophy meets feline charm.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={quicksand.variable}>
      <body className="font-quicksand min-h-screen">
        <ThemeProvider>
          <Sparkles />
          <NavBar />
          <main>{children}</main>
          <Footer />
          <MusicPlayer />
        </ThemeProvider>
      </body>
    </html>
  )
}
