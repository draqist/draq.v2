import Navigation from '@/components/core/Navigation'
import SmoothScrolling from '@/components/core/SmoothScrolling'
import type { Metadata } from 'next'
import { Space_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import "./globals.css"

// The "Cabinet" Font - A modern grotesque for headlines
const cabinetGrotesk = localFont({
  src: [
    {
      path: '../../public/fonts/CabinetGrotesk-Thin.otf',
      weight: '100',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Extralight.otf',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Light.otf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Regular.otf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Medium.otf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Bold.otf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Extrabold.otf',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../../public/fonts/CabinetGrotesk-Black.otf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-cabinet'
})

// The "Engineer" Font
const spaceMono = Space_Mono({ 
  weight: ['400', '700'], 
  subsets: ['latin'], 
  variable: '--font-space' 
})

export const metadata: Metadata = {
  title: 'The Anthology',
  description: 'A collection of code and verse.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${cabinetGrotesk.variable} ${spaceMono.variable} antialiased`}>
        <Navigation />
        <SmoothScrolling>
        {children}
        </SmoothScrolling>
      </body>
    </html>
  )
}