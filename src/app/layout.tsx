import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
})

export const metadata: Metadata = {
    title: 'Good for Business — Accountants & Business Advisors | Auckland, NZ',
    description:
        'Expert accounting, tax planning, and business advisory for NZ sole traders, startups, and growing companies. Plain-English advice, proactive support, and trusted local expertise.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en-NZ" className={inter.className}>
            <body className="min-h-dvh bg-white text-slate-900 antialiased">
                {children}
            </body>
        </html>
    )
}
