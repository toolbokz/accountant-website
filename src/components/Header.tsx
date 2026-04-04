'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Container } from '@/components/Container'
import { nav, site } from '@/lib/site'

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false)

    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur-lg supports-[backdrop-filter]:bg-white/60">
            <Container>
                <div className="flex h-[4.5rem] items-center justify-between gap-6">
                    <Link href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-slate-950">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
                            G
                        </span>
                        {site.shortName}
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
                        {nav.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <Link
                            href={site.phoneHref}
                            className="hidden rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 sm:inline-flex"
                        >
                            {site.phone}
                        </Link>
                        <Link
                            href="#contact"
                            className="hidden items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 sm:inline-flex"
                        >
                            Book a consultation
                        </Link>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950 lg:hidden"
                            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                        >
                            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>
            </Container>

            {mobileOpen && (
                <div className="border-t border-slate-200/60 bg-white lg:hidden">
                    <Container>
                        <nav className="flex flex-col gap-1 py-4">
                            {nav.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-lg px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/60 pt-4">
                                <Link
                                    href={site.phoneHref}
                                    className="rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                                >
                                    Call {site.phone}
                                </Link>
                                <Link
                                    href="#contact"
                                    onClick={() => setMobileOpen(false)}
                                    className="rounded-full bg-slate-950 px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                                >
                                    Book a consultation
                                </Link>
                            </div>
                        </nav>
                    </Container>
                </div>
            )}
        </header>
    )
}
