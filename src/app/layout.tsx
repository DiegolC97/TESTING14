import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Testing Work History',
  description: 'A Next.js application for testing work history management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="min-h-screen bg-background text-foreground">
          <header className="border-b border-border bg-card">
            <div className="container mx-auto px-4 py-4">
              <h1 className="text-2xl font-bold">Testing Work History</h1>
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">{children}</main>
          <footer className="mt-auto border-t border-border bg-card">
            <div className="container mx-auto px-4 py-4 text-center text-sm text-muted-foreground">
              © 2024 Testing Work History. Built with Next.js and TypeScript.
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
