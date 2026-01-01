import { Container } from '@/components/Container'
import { site } from '@/lib/site'

export function Footer() {
    return (
        <footer className="border-t border-slate-200/70 bg-slate-50 py-10">
            <Container>
                <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold text-slate-950">{site.name}</p>
                        <p className="mt-1 text-sm text-slate-700">
                            {site.address.line1}, {site.address.line2}
                        </p>
                        <p className="mt-1 text-sm text-slate-700">Phone: {site.phone}</p>
                        <p className="mt-1 text-sm text-slate-700">Accountants & Business Advisors – Auckland, NZ</p>
                    </div>

                    <p className="text-sm text-slate-600">© {new Date().getFullYear()} {site.shortName}. All rights reserved.</p>
                </div>
            </Container>
        </footer>
    )
}
