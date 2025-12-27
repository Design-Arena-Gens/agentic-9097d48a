import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Sora Channel Automation Agent',
  description: 'Automate your Sora channel with viral topics',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
