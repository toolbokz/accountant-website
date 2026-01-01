import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { Container } from '@/components/Container'
import { ContactForm } from '@/components/ContactForm'
import { site } from '@/lib/site'

export default function Home() {
    return (
        <div id="top" className="bg-transparent">
            <Header />

            {/*
        Hero design decisions:
        - Big, calm headline with a direct business outcome.
        - Two CTAs (book + call) for conversion on mobile and desktop.
        - Social proof (5.0 stars) is immediately visible.
      */}
            <main>
                <section className="relative overflow-hidden border-b border-slate-200/70 bg-white py-16 sm:py-20">
                    {/*
                      Background styling notes:
                      - Keep it subtle: no hard shapes, just soft light for a premium feel.
                      - Use Tailwind alpha utilities (no custom colors) to stay on-brand.
                    */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute -top-28 left-1/2 h-80 w-[52rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
                        <div className="absolute -bottom-28 left-1/2 h-80 w-[52rem] -translate-x-1/2 rounded-full bg-slate-950/5 blur-3xl" />
                        <div className="absolute left-[-8rem] top-[10rem] h-72 w-72 rounded-full bg-emerald-500/5 blur-3xl" />
                        <div className="absolute right-[-10rem] top-[6rem] h-80 w-80 rounded-full bg-slate-950/5 blur-3xl" />
                    </div>

                    <Container>
                        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
                            <div className="lg:col-span-7">
                                <Reveal>
                                    <p className="inline-flex items-center rounded-full bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200">
                                        {site.rating.value.toFixed(1)} stars • {site.rating.count} {site.rating.source}
                                    </p>

                                    <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                                        Calm, proactive accounting that helps your{' '}
                                        <span className="bg-gradient-to-r from-slate-950 to-emerald-700 bg-clip-text text-transparent">
                                            business grow
                                        </span>
                                        .
                                    </h1>

                                    <p className="mt-5 max-w-xl text-pretty text-base leading-7 text-slate-700 sm:text-lg">
                                        We support NZ sole traders, startups, and growing companies with accounting & compliance, tax planning, and
                                        plain-English business advisory — so you can make confident decisions all year.
                                    </p>

                                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                                        <Button href="#contact" variant="primary">
                                            Book a consultation
                                        </Button>
                                        <Button href={site.phoneHref} variant="secondary">
                                            Call {site.phone}
                                        </Button>
                                    </div>

                                    <div className="mt-8 grid gap-3 sm:grid-cols-3">
                                        <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                            <p className="text-sm font-semibold text-slate-950">Plain-English advice</p>
                                            <p className="mt-1 text-sm text-slate-700">No jargon. Just clear options and next steps.</p>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                            <p className="text-sm font-semibold text-slate-950">Proactive support</p>
                                            <p className="mt-1 text-sm text-slate-700">We plan ahead — not just file and forget.</p>
                                        </div>
                                        <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-4 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                            <p className="text-sm font-semibold text-slate-950">Xero-ready</p>
                                            <p className="mt-1 text-sm text-slate-700">Modern cloud systems for faster clarity.</p>
                                        </div>
                                    </div>
                                </Reveal>
                            </div>

                            <div className="lg:col-span-5">
                                <Reveal className="lg:pl-6">
                                    <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                        <p className="text-sm font-semibold text-slate-950">What you get in a consultation</p>
                                        <ul className="mt-4 space-y-3 text-sm text-slate-700">
                                            <li className="flex gap-3">
                                                <span aria-hidden="true" className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                                                A quick review of where you are now
                                            </li>
                                            <li className="flex gap-3">
                                                <span aria-hidden="true" className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                                                Clear priorities for compliance + cash flow
                                            </li>
                                            <li className="flex gap-3">
                                                <span aria-hidden="true" className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                                                Practical tax planning opportunities
                                            </li>
                                            <li className="flex gap-3">
                                                <span aria-hidden="true" className="mt-1 h-2 w-2 rounded-full bg-emerald-600" />
                                                A simple, sensible next-step plan
                                            </li>
                                        </ul>

                                        <div className="mt-6 rounded-2xl bg-slate-50/80 p-4 ring-1 ring-slate-200/70">
                                            <p className="text-sm font-semibold text-slate-950">Based in Parnell</p>
                                            <p className="mt-1 text-sm text-slate-700">{site.address.line1}</p>
                                            <p className="text-sm text-slate-700">{site.address.line2}</p>
                                            <p className="mt-3 text-sm text-slate-700">
                                                <span className="font-semibold text-slate-950">Hours:</span> {site.hours}
                                            </p>
                                        </div>
                                    </div>
                                </Reveal>
                            </div>
                        </div>
                    </Container>
                </section>

                <Section
                    id="services"
                    eyebrow="Services"
                    title="Everything you need to stay compliant — and move forward"
                    description="We’re built for NZ small businesses: clean books, confident filings, and advisory that turns numbers into decisions."
                >
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                title: 'Accounting & Compliance',
                                body: 'Monthly or quarterly reporting, annual accounts, and confidence that your obligations are handled properly — without the stress.',
                            },
                            {
                                title: 'Tax Planning & IRD Support',
                                body: 'Forward-looking tax planning, IRD liaison, and practical guidance so there are no surprises at year-end.',
                            },
                            {
                                title: 'Business Advisory & Strategy',
                                body: 'Cash flow, pricing, profitability, and decision support — grounded in your real numbers and your real goals.',
                            },
                            {
                                title: 'Cloud Accounting (Xero focus)',
                                body: 'Setup, tidy-ups, training, and workflows that keep your bookkeeping simple and your reporting reliable.',
                            },
                            {
                                title: 'Support for Sole Traders',
                                body: 'Straightforward support for GST, income tax, and staying on top of compliance while you do the work.',
                            },
                            {
                                title: 'SMEs & Startups',
                                body: 'Growing pains, systems, forecasting, and planning — with an advisor who can keep up with change.',
                            },
                        ].map((item) => (
                            <Reveal key={item.title}>
                                <div className="h-full rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                    <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-700">{item.body}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Section>

                <Section
                    id="why"
                    eyebrow="Why choose us"
                    title="Trusted, approachable, and built for NZ business"
                    description="We combine a high-end advisory approach with the practicality small businesses need day-to-day."
                    className="bg-slate-50"
                >
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
                        <Reveal className="lg:col-span-5">
                            <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                <p className="text-sm font-semibold text-slate-950">Social proof</p>
                                <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{site.rating.value.toFixed(1)}</p>
                                <p className="mt-1 text-sm text-slate-700">Stars from {site.rating.count} {site.rating.source}</p>
                                <p className="mt-4 text-sm leading-6 text-slate-700">
                                    Clients come to us for clarity and stay for the calm, proactive support.
                                </p>
                            </div>
                        </Reveal>

                        <div className="grid gap-4 lg:col-span-7 sm:grid-cols-2">
                            {[
                                {
                                    title: 'Experienced advisors',
                                    body: 'We’ve seen what works across industries — and we tailor it to your business, not a template.',
                                },
                                {
                                    title: 'Plain-English advice',
                                    body: 'We translate financials into decisions you can act on this week.',
                                },
                                {
                                    title: 'Proactive, not reactive',
                                    body: 'Tax planning and reporting rhythms that keep you ahead of deadlines and surprises.',
                                },
                                {
                                    title: 'NZ-focused expertise',
                                    body: 'We understand the realities of IRD, GST, and running a business in New Zealand.',
                                },
                            ].map((item) => (
                                <Reveal key={item.title}>
                                    <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                        <h3 className="text-base font-semibold text-slate-950">{item.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-700">{item.body}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </Section>

                <Section
                    id="about"
                    eyebrow="About"
                    title="A long-term partner for the way you actually run a business"
                    description="Good for Business is built around relationships. We don’t just prepare accounts — we help you understand them, use them, and make better decisions with them."
                >
                    <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                        <Reveal className="lg:col-span-7">
                            <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
                                <p className="text-sm leading-6 text-slate-700">
                                    You deserve an accountant who’s easy to talk to, proactive with advice, and confident when things get complex.
                                    We keep your compliance tidy and your reporting useful — then we help you plan for what’s next.
                                </p>
                                <p className="mt-4 text-sm leading-6 text-slate-700">
                                    Whether you’re starting out, scaling up, or tightening margins, our role is the same: bring clarity, reduce risk,
                                    and support your decisions with reliable numbers.
                                </p>
                            </div>
                        </Reveal>
                        <Reveal className="lg:col-span-5">
                            <div className="rounded-3xl border border-slate-200/70 bg-slate-50/80 p-6 ring-1 ring-slate-200/60">
                                <p className="text-sm font-semibold text-slate-950">The approach</p>
                                <ol className="mt-4 space-y-3 text-sm text-slate-700">
                                    <li>
                                        <span className="font-semibold text-slate-950">1.</span> Understand your business and goals
                                    </li>
                                    <li>
                                        <span className="font-semibold text-slate-950">2.</span> Set up clean systems and reporting rhythm
                                    </li>
                                    <li>
                                        <span className="font-semibold text-slate-950">3.</span> Plan proactively, then execute calmly
                                    </li>
                                </ol>
                                <p className="mt-4 text-sm text-slate-700">
                                    It’s professional — but never cold.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </Section>

                <Section
                    id="testimonials"
                    eyebrow="Testimonials"
                    title="Trusted by business owners who want clarity"
                    description={`Based on ${site.rating.value.toFixed(1)} stars from ${site.rating.count} Google reviews.`}
                    className="bg-slate-50"
                >
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {[
                            {
                                quote:
                                    'We finally feel on top of our numbers. Everything is clear, the filings are smooth, and the advice is genuinely practical.',
                                name: 'Owner, trades business (Auckland)',
                            },
                            {
                                quote:
                                    'The best part is how proactive they are. We plan ahead, understand our tax position, and make decisions with confidence.',
                                name: 'Founder, services company',
                            },
                            {
                                quote:
                                    'Friendly, responsive, and straight to the point. They helped tidy up Xero and now our reports actually mean something.',
                                name: 'Director, small retail business',
                            },
                        ].map((t) => (
                            <Reveal key={t.name}>
                                <figure className="h-full rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                    <blockquote className="text-sm leading-6 text-slate-700">“{t.quote}”</blockquote>
                                    <figcaption className="mt-4 text-sm font-semibold text-slate-950">{t.name}</figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </Section>

                <Section
                    id="contact"
                    eyebrow="Contact"
                    title="Book a consultation"
                    description="Tell us where you’re at and what you need. We’ll come back with clear next steps."
                >
                    <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                        <Reveal className="lg:col-span-5">
                            <div className="rounded-3xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-md hover:shadow-slate-900/10">
                                <p className="text-sm font-semibold text-slate-950">Contact details</p>
                                <dl className="mt-4 space-y-3 text-sm text-slate-700">
                                    <div>
                                        <dt className="font-semibold text-slate-950">Phone</dt>
                                        <dd className="mt-1">
                                            <Link className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-500" href={site.phoneHref}>
                                                {site.phone}
                                            </Link>
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-slate-950">Hours</dt>
                                        <dd className="mt-1">{site.hours}</dd>
                                    </div>
                                    <div>
                                        <dt className="font-semibold text-slate-950">Address</dt>
                                        <dd className="mt-1">{site.address.line1}</dd>
                                        <dd>{site.address.line2}</dd>
                                    </div>
                                </dl>

                                <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/70">
                                    {/* No API key required: simple Google Maps embed by query */}
                                    <iframe
                                        title="Map: Good for Business — Parnell, Auckland"
                                        src="https://www.google.com/maps?q=117%2F125%20Saint%20Georges%20Bay%20Road%2C%20Parnell%2C%20Auckland%201052%2C%20New%20Zealand&output=embed"
                                        className="h-56 w-full"
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                    />
                                </div>
                            </div>
                        </Reveal>

                        <Reveal className="lg:col-span-7">
                            <ContactForm />
                        </Reveal>
                    </div>
                </Section>

                <section className="relative overflow-hidden border-t border-slate-200/70 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 py-14">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-3xl" />
                        <div className="absolute -bottom-24 right-[-10rem] h-72 w-72 rounded-full bg-white/5 blur-3xl" />
                    </div>
                    <Container>
                        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-balance text-2xl font-semibold tracking-tight text-white">
                                    Ready for calmer compliance and better decisions?
                                </h2>
                                <p className="mt-2 text-sm text-slate-300">
                                    Book a consultation or call us — we’ll make the next step simple.
                                </p>
                            </div>
                            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                                <Link
                                    href="#contact"
                                    className="inline-flex h-11 items-center justify-center rounded-full bg-white/90 px-5 text-sm font-semibold text-slate-950 shadow-sm shadow-black/15 ring-1 ring-white/20 backdrop-blur transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                                >
                                    Book a consultation
                                </Link>
                                <Link
                                    href={site.phoneHref}
                                    className="inline-flex h-11 items-center justify-center rounded-full bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm shadow-emerald-700/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                                >
                                    Call {site.phone}
                                </Link>
                            </div>
                        </Reveal>
                    </Container>
                </section>
            </main>

            <Footer />
        </div>
    )
}
