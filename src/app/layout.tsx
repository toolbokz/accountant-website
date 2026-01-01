import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Good for Business — Accountants & Business Advisors (Auckland, NZ)',
    description:
        'Accounting, tax, and business advisory for NZ sole traders, startups, and growing companies. Plain-English advice, proactive support, and calm confidence.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en-NZ" className={inter.className}>
            <body className="min-h-dvh bg-slate-50 text-slate-900 antialiased selection:bg-emerald-200 selection:text-slate-950">
                {children}
            </body>
        </html>
    )
}
