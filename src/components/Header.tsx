import Link from 'next/link'
import { Container } from '@/components/Container'
import { nav, site } from '@/lib/site'

export function Header() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <Container>
                <div className="flex h-16 items-center justify-between gap-6">
                    <Link href="#top" className="font-semibold tracking-tight text-slate-950">
                        {site.shortName} <span className="text-emerald-600">•</span>
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-slate-700 underline decoration-transparent underline-offset-8 transition hover:text-slate-950 hover:decoration-slate-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <Link
                            href={site.phoneHref}
                            className="hidden rounded-full px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 sm:inline-flex"
                        >
                            Call {site.phone}
                        </Link>
                        <Link
                            href="#contact"
                            className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-emerald-500 to-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-700/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-emerald-500 hover:to-emerald-800 hover:shadow-md hover:shadow-emerald-700/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                        >
                            Book a consultation
                        </Link>
                    </div>
                </div>
            </Container>
        </header>
    )
}
