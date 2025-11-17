import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'ABCD Exam - AI-Powered Exam Preparation',
  description: 'Transform your exam preparation with AI-powered quizzes. Upload, Generate, Master.',
  keywords: ['exam preparation', 'AI quizzes', 'study platform', 'online learning'],
  authors: [{ name: 'ABCD Exam Team' }],
  openGraph: {
    title: 'ABCD Exam - AI-Powered Exam Preparation',
    description: 'Transform your exam preparation with AI-powered quizzes',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
