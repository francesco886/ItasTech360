import '@/styles/globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'InsurTech360 - Smart Insurance Platform',
  description: 'AI-powered insurance with instant claims, dynamic premiums, and IoT prevention',
  keywords: ['insurance', 'insurtech', 'AI', 'IoT', 'claims', 'health', 'property'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
