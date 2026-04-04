import Link from 'next/link'
import { Container } from '@/components/Container'
import { nav, site } from '@/lib/site'

export function Footer() {
    return (
        <footer className="border-t border-slate-800 bg-slate-950 py-16 text-slate-400">
            <Container>
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="sm:col-span-2 lg:col-span-1">
                        <Link href="#top" className="flex items-center gap-2.5 font-semibold text-white">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
                                G
                            </span>
                            {site.shortName}
                        </Link>
                        <p className="mt-4 text-sm leading-6">
                            Accounting, tax, and business advisory for NZ sole traders, startups, and growing companies.
                        </p>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-white">Quick links</p>
                        <ul className="mt-4 space-y-3">
                            {nav.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="text-sm transition-colors hover:text-white">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-white">Services</p>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li>Accounting & Compliance</li>
                            <li>Tax Planning</li>
                            <li>Business Advisory</li>
                            <li>Cloud Accounting</li>
                            <li>Sole Trader Support</li>
                        </ul>
                    </div>

                    <div>
                        <p className="text-sm font-semibold text-white">Contact</p>
                        <ul className="mt-4 space-y-3 text-sm">
                            <li>
                                <Link href={site.phoneHref} className="transition-colors hover:text-white">
                                    {site.phone}
                                </Link>
                            </li>
                            <li>{site.emailSuggested}</li>
                            <li>{site.address.line1}</li>
                            <li>{site.address.line2}</li>
                            <li className="pt-1 text-slate-500">{site.hours}</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} {site.shortName}. All rights reserved.
                    </p>
                    <p className="text-sm text-slate-600">
                        Accountants & Business Advisors — Auckland, NZ
                    </p>
                </div>
            </Container>
        </footer>
    )
}
