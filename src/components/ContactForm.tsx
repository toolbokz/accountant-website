'use client'

import { useMemo, useState } from 'react'
import { Send } from 'lucide-react'

type FormState = {
    name: string
    email: string
    phone: string
    service: string
    message: string
}

const initialState: FormState = { name: '', email: '', phone: '', service: '', message: '' }

const serviceOptions = [
    'Accounting & Compliance',
    'Tax Planning',
    'Business Advisory',
    'Cloud Accounting (Xero)',
    'Sole Trader Support',
    'SME / Startup Support',
    'Other',
]

export function ContactForm() {
    const [state, setState] = useState<FormState>(initialState)
    const [submitted, setSubmitted] = useState(false)

    const isValid = useMemo(() => {
        return state.name.trim().length > 1 && state.email.includes('@') && state.message.trim().length > 10
    }, [state])

    function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
        setState((prev) => ({ ...prev, [key]: value }))
    }

    function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!isValid) return
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">
                    <Send className="h-5 w-5 text-emerald-600" />
                </div>
                <p className="mt-4 text-lg font-semibold text-slate-950">Thanks &mdash; we have got your message.</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                    We will respond within 1 business day. If urgent, call us on{' '}
                    <span className="font-semibold text-slate-950">021 383 312</span>.
                </p>
            </div>
        )
    }

    const inputClasses =
        'h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20'

    return (
        <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-slate-200/60 bg-white p-8 shadow-sm shadow-slate-900/5"
        >
            <p className="text-lg font-semibold text-slate-950">Send us a message</p>
            <p className="mt-1 text-sm text-slate-500">We will get back to you within one business day.</p>

            <div className="mt-6 grid gap-5">
                <div className="grid gap-1.5">
                    <label htmlFor="name" className="text-sm font-medium text-slate-700">
                        Name <span className="text-red-400">*</span>
                    </label>
                    <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={state.name}
                        onChange={(e) => onChange('name', e.target.value)}
                        className={inputClasses}
                        placeholder="Your full name"
                        required
                    />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                        <label htmlFor="email" className="text-sm font-medium text-slate-700">
                            Email <span className="text-red-400">*</span>
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={state.email}
                            onChange={(e) => onChange('email', e.target.value)}
                            className={inputClasses}
                            placeholder="you@business.co.nz"
                            required
                        />
                    </div>

                    <div className="grid gap-1.5">
                        <label htmlFor="phone" className="text-sm font-medium text-slate-700">
                            Phone <span className="text-slate-400">(optional)</span>
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={state.phone}
                            onChange={(e) => onChange('phone', e.target.value)}
                            className={inputClasses}
                            placeholder="021 000 0000"
                        />
                    </div>
                </div>

                <div className="grid gap-1.5">
                    <label htmlFor="service" className="text-sm font-medium text-slate-700">
                        What do you need help with?
                    </label>
                    <select
                        id="service"
                        name="service"
                        value={state.service}
                        onChange={(e) => onChange('service', e.target.value)}
                        className={inputClasses + ' appearance-none'}
                    >
                        <option value="">Select a service...</option>
                        {serviceOptions.map((opt) => (
                            <option key={opt} value={opt}>
                                {opt}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="grid gap-1.5">
                    <label htmlFor="message" className="text-sm font-medium text-slate-700">
                        Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={state.message}
                        onChange={(e) => onChange('message', e.target.value)}
                        className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        placeholder="Tell us about your business and what you are looking for..."
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={!isValid}
                    className="inline-flex h-12 items-center justify-center rounded-xl bg-slate-950 px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                >
                    Send message
                    <Send className="ml-2 h-4 w-4" />
                </button>
            </div>
        </form>
    )
}
