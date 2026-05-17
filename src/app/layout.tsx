import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'JG University - Excellence in Education',
  description: 'Leading institution in higher education with world-class faculty and state-of-the-art facilities.',
  keywords: 'university, education, degree programs, research, innovation',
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
