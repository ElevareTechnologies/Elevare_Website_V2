import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsApp from '@/components/ui/WhatsApp'
import PageTransition from '@/components/ui/PageTransition'

export const metadata: Metadata = {
  title: { default: 'Elevare Technology', template: '%s | Elevare Technology' },
  description: 'Full-stack development, AI/ML, cloud infrastructure, ERP integrations and more. We build what your business needs to scale.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        <Navbar />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <WhatsApp />
      </body>
    </html>
  )
}
