import Image from 'next/image'
import Link from 'next/link'
import { Calculator, FileText, TrendingUp, Cloud, Briefcase, Building2, Shield, MessageCircle, Clock, MapPin, Star, ArrowRight, Phone, CheckCircle2 } from 'lucide-react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Section } from '@/components/Section'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { Container } from '@/components/Container'
import { ContactForm } from '@/components/ContactForm'
import { FAQ } from '@/components/FAQ'
import { site, services, stats, processSteps, testimonials, whyUs } from '@/lib/site'
import { getImages } from '@/lib/images'

const iconMap = {
    Calculator,
    FileText,
    TrendingUp,
    Cloud,
    Briefcase,
    Building2,
    Shield,
    MessageCircle,
    Clock,
    MapPin,
} as const

export default async function Home() {
    const [heroImage, aboutImage] = await getImages([
        'professional accountant office modern',
        'business meeting financial advisor',
    ])

    return (
        <div id="top" className="bg-white">
            <Header />

            <main>
                {/* ─── Hero ─── */}
                <section className="relative overflow-hidden bg-white pb-20 pt-16 sm:pb-28 sm:pt-24">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-emerald-50 blur-3xl" />
                        <div className="absolute -bottom-20 left-[-10rem] h-80 w-80 rounded-full bg-slate-50 blur-3xl" />
                    </div>

                    <Container>
                        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
                            <div className="relative z-10">
                                <Reveal>
                                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5">
                                        <Star className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500" />
                                        <span className="text-sm font-medium text-emerald-700">
                                            {site.rating.value.toFixed(1)} rating from {site.rating.count} {site.rating.source}
                                        </span>
                                    </div>

                                    <h1 className="mt-8 text-balance text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
                                        Calm, proactive accounting that helps your business{' '}
                                        <span className="text-emerald-600">grow</span>.
                                    </h1>

                                    <p className="mt-6 max-w-lg text-pretty text-lg leading-8 text-slate-600">
                                        We support NZ sole traders, startups, and growing companies with accounting, tax planning, and plain-English business advisory &mdash; so you can make confident decisions all year.
                                    </p>

                                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                                        <Button href="#contact" variant="primary">
                                            Book a free consultation
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                        <Button href={site.phoneHref} variant="secondary">
                                            <Phone className="mr-2 h-4 w-4" />
                                            {site.phone}
                                        </Button>
                                    </div>

                                    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
                                        <span className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                            Fixed-fee pricing
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                            Xero certified
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                            Based in Auckland
                                        </span>
                                    </div>
                                </Reveal>
                            </div>

                            <Reveal>
                                <div className="relative">
                                    {heroImage ? (
                                        <div className="overflow-hidden rounded-2xl shadow-2xl shadow-slate-900/10">
                                            <Image
                                                src={heroImage.src}
                                                alt={heroImage.alt}
                                                width={640}
                                                height={480}
                                                className="h-auto w-full object-cover"
                                                priority
                                            />
                                            <p className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs text-slate-500 backdrop-blur">
                                                Photo by{' '}
                                                <a href={heroImage.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">
                                                    {heroImage.credit}
                                                </a>{' '}
                                                / {heroImage.provider === 'unsplash' ? 'Unsplash' : 'Pexels'}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="flex h-80 items-center justify-center rounded-2xl bg-slate-100">
                                            <Building2 className="h-16 w-16 text-slate-300" />
                                        </div>
                                    )}
                                    <div className="absolute -bottom-6 -left-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
                                        <p className="text-3xl font-bold text-slate-950">{site.rating.value.toFixed(1)}</p>
                                        <div className="mt-1 flex gap-0.5">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                        <p className="mt-1 text-xs text-slate-500">{site.rating.count} {site.rating.source}</p>
                                    </div>
                                </div>
                            </Reveal>
                        </div>
                    </Container>
                </section>

                {/* ─── Stats Bar ─── */}
                <section className="border-y border-slate-200 bg-slate-50">
                    <Container>
                        <div className="grid grid-cols-2 divide-x divide-slate-200 lg:grid-cols-4">
                            {stats.map((stat) => (
                                <Reveal key={stat.label}>
                                    <div className="px-6 py-10 text-center sm:px-8">
                                        <p className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">{stat.value}</p>
                                        <p className="mt-2 text-sm font-medium text-slate-500">{stat.label}</p>
                                    </div>
                                </Reveal>
                            ))}
                        </div>
                    </Container>
                </section>

                {/* ─── Services ─── */}
                <Section
                    id="services"
                    eyebrow="Services"
                    title="Everything you need to stay compliant and move forward"
                    description="Built for NZ small businesses: clean books, confident filings, and advisory that turns numbers into decisions."
                    centered
                >
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {services.map((item) => {
                            const Icon = iconMap[item.icon]
                            return (
                                <Reveal key={item.title}>
                                    <div className="group h-full rounded-2xl border border-slate-200/60 bg-white p-7 transition-all duration-300 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-100">
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <h3 className="mt-5 text-base font-semibold text-slate-950">{item.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                                    </div>
                                </Reveal>
                            )
                        })}
                    </div>
                    <Reveal>
                        <div className="mt-12 text-center">
                            <Button href="#contact" variant="primary">
                                Get started today
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </Reveal>
                </Section>

                {/* ─── Process ─── */}
                <Section
                    id="process"
                    eyebrow="How we work"
                    title="A simple, structured process from day one"
                    description="No confusion, no surprises. Here is how we work with every client."
                    className="bg-slate-50"
                    centered
                >
                    <div className="grid gap-8 lg:grid-cols-3">
                        {processSteps.map((step, index) => (
                            <Reveal key={step.step}>
                                <div className="relative rounded-2xl border border-slate-200/60 bg-white p-8">
                                    <span className="text-5xl font-bold text-slate-100">{step.step}</span>
                                    <h3 className="mt-4 text-lg font-semibold text-slate-950">{step.title}</h3>
                                    <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
                                    {index < processSteps.length - 1 && (
                                        <div className="absolute -right-4 top-1/2 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 lg:flex">
                                            <ArrowRight className="h-4 w-4" />
                                        </div>
                                    )}
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Section>

                {/* ─── Why Us + About ─── */}
                <Section
                    id="why"
                    eyebrow="Why choose us"
                    title="Trusted, approachable, and built for NZ business"
                    description="We combine a high-end advisory approach with the practicality small businesses need day-to-day."
                >
                    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
                        <div className="grid gap-6 sm:grid-cols-2">
                            {whyUs.map((item) => {
                                const Icon = iconMap[item.icon]
                                return (
                                    <Reveal key={item.title}>
                                        <div className="rounded-2xl border border-slate-200/60 bg-white p-6 transition-all duration-300 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                                                <Icon className="h-5 w-5" />
                                            </div>
                                            <h3 className="mt-4 text-base font-semibold text-slate-950">{item.title}</h3>
                                            <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                                        </div>
                                    </Reveal>
                                )
                            })}
                        </div>

                        <Reveal>
                            <div className="overflow-hidden rounded-2xl">
                                {aboutImage ? (
                                    <div className="relative">
                                        <Image
                                            src={aboutImage.src}
                                            alt={aboutImage.alt}
                                            width={640}
                                            height={480}
                                            className="h-auto w-full rounded-2xl object-cover"
                                        />
                                        <p className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs text-slate-500 backdrop-blur">
                                            Photo by{' '}
                                            <a href={aboutImage.creditUrl} target="_blank" rel="noopener noreferrer" className="underline">
                                                {aboutImage.credit}
                                            </a>{' '}
                                            / {aboutImage.provider === 'unsplash' ? 'Unsplash' : 'Pexels'}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="flex h-72 items-center justify-center rounded-2xl bg-slate-100">
                                        <Shield className="h-16 w-16 text-slate-300" />
                                    </div>
                                )}
                            </div>
                            <div className="mt-8 rounded-2xl border border-slate-200/60 bg-slate-50 p-7">
                                <p className="text-sm font-semibold text-slate-950">Our approach</p>
                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    You deserve an accountant who is easy to talk to, proactive with advice, and confident when things get complex. We keep your compliance tidy and your reporting useful &mdash; then we help you plan for what is next.
                                </p>
                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    Whether you are starting out, scaling up, or tightening margins, our role is the same: bring clarity, reduce risk, and support your decisions with reliable numbers.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </Section>

                {/* ─── Testimonials ─── */}
                <Section
                    id="testimonials"
                    eyebrow="Testimonials"
                    title="Trusted by business owners who want clarity"
                    description={`${site.rating.value.toFixed(1)} stars from ${site.rating.count} ${site.rating.source}. Here is what our clients say.`}
                    className="bg-slate-50"
                    centered
                >
                    <div className="grid gap-6 md:grid-cols-3">
                        {testimonials.map((t) => (
                            <Reveal key={t.name}>
                                <figure className="h-full rounded-2xl border border-slate-200/60 bg-white p-7 transition-all duration-300 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5">
                                    <div className="flex gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                                        ))}
                                    </div>
                                    <blockquote className="mt-4 text-sm leading-7 text-slate-600">
                                        &ldquo;{t.quote}&rdquo;
                                    </blockquote>
                                    <figcaption className="mt-6 border-t border-slate-100 pt-4">
                                        <p className="text-sm font-semibold text-slate-950">{t.name}</p>
                                        <p className="text-sm text-slate-500">{t.role}</p>
                                    </figcaption>
                                </figure>
                            </Reveal>
                        ))}
                    </div>
                </Section>

                {/* ─── FAQ ─── */}
                <Section
                    id="faq"
                    eyebrow="FAQs"
                    title="Common questions, straight answers"
                    description="Everything you need to know about working with us."
                    centered
                >
                    <FAQ />
                </Section>

                {/* ─── CTA Banner ─── */}
                <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                        <div className="absolute -top-24 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
                    </div>
                    <Container>
                        <Reveal>
                            <div className="mx-auto max-w-2xl text-center">
                                <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                                    Ready for calmer compliance and better decisions?
                                </h2>
                                <p className="mx-auto mt-4 max-w-lg text-base leading-7 text-slate-400">
                                    Book a free consultation or call us &mdash; we will make the next step simple.
                                </p>
                                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                                    <Link
                                        href="#contact"
                                        className="inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-slate-950 shadow-sm transition-all duration-200 hover:bg-slate-100"
                                    >
                                        Book a consultation
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                    <Link
                                        href={site.phoneHref}
                                        className="inline-flex h-12 items-center justify-center rounded-full border border-slate-700 px-6 text-sm font-semibold text-white transition-all duration-200 hover:border-slate-600 hover:bg-slate-800"
                                    >
                                        <Phone className="mr-2 h-4 w-4" />
                                        Call {site.phone}
                                    </Link>
                                </div>
                            </div>
                        </Reveal>
                    </Container>
                </section>

                {/* ─── Contact ─── */}
                <Section
                    id="contact"
                    eyebrow="Contact"
                    title="Book a consultation"
                    description="Tell us where you are at and what you need. We will come back with clear next steps."
                >
                    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                        <Reveal className="lg:col-span-5">
                            <div className="space-y-6">
                                <div className="rounded-2xl border border-slate-200/60 bg-white p-7">
                                    <p className="text-base font-semibold text-slate-950">Contact details</p>
                                    <dl className="mt-5 space-y-4 text-sm text-slate-600">
                                        <div className="flex gap-3">
                                            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                            <div>
                                                <dt className="font-semibold text-slate-950">Phone</dt>
                                                <dd className="mt-0.5">
                                                    <Link className="underline decoration-slate-300 underline-offset-4 hover:decoration-slate-500" href={site.phoneHref}>
                                                        {site.phone}
                                                    </Link>
                                                </dd>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                            <div>
                                                <dt className="font-semibold text-slate-950">Hours</dt>
                                                <dd className="mt-0.5">{site.hours}</dd>
                                            </div>
                                        </div>
                                        <div className="flex gap-3">
                                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                                            <div>
                                                <dt className="font-semibold text-slate-950">Address</dt>
                                                <dd className="mt-0.5">{site.address.line1}</dd>
                                                <dd>{site.address.line2}</dd>
                                            </div>
                                        </div>
                                    </dl>
                                </div>

                                <div className="overflow-hidden rounded-2xl border border-slate-200/60">
                                    <iframe
                                        title="Map: Good for Business, Parnell, Auckland"
                                        src="https://www.google.com/maps?q=117%2F125%20Saint%20Georges%20Bay%20Road%2C%20Parnell%2C%20Auckland%201052%2C%20New%20Zealand&output=embed"
                                        className="h-64 w-full"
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
            </main>

            <Footer />
        </div>
    )
}
