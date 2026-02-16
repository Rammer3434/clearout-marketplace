/**
 * ROOT LAYOUT
 * 
 * This wraps every page in your app.
 * Contains navigation, fonts, and global styles.
 * 
 * AI Agents: Changes here affect the entire site!
 */

import './globals.css'
import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'Clearout - Surrey & Vancouver\'s Verified Digital Yard Sale',
  description: 'List for free. Just $1 when you sell. No resellers. Just everyday people, locally.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
      </body>
    </html>
  )
}
