import type { Metadata } from 'next'
import './globals.css'
import NeuralBackground from '@/components/NeuralBackground'
import Navigation from '@/components/Navigation'

export const metadata: Metadata = {
  title: 'Andrew Smigaj - AI Engineer',
  description: 'Portfolio showcasing AI/ML projects, Unity development, and technical innovations. Exploring the intersection of artificial intelligence and interactive systems.',
  keywords: ['AI Engineer', 'Machine Learning', 'Unity', 'LLM', 'Mechanistic Interpretability', 'Portfolio'],
  authors: [{ name: 'Andrew Smigaj' }],
  openGraph: {
    title: 'Andrew Smigaj - AI Engineer',
    description: 'Exploring AI models and building interactive systems',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        <NeuralBackground />
        <Navigation />
        <main className="relative">
          {children}
        </main>
      </body>
    </html>
  )
}
