import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jeremy Yang — Composer & Sound Designer',
  description: 'Commercial composition & sound design portfolio.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-zinc-100">{children}</body>
    </html>
  )
}
