'use client'

import { useMemo, useState } from 'react'

type FormState = {
    name: string
    email: string
    phone: string
    message: string
}

const initialState: FormState = { name: '', email: '', phone: '', message: '' }

export function ContactForm() {
    const [state, setState] = useState<FormState>(initialState)
    const [submitted, setSubmitted] = useState(false)

    const isValid = useMemo(() => {
        const hasBasics = state.name.trim().length > 1 && state.email.includes('@') && state.message.trim().length > 10
        return hasBasics
    }, [state])

    function onChange<K extends keyof FormState>(key: K, value: FormState[K]) {
        setState((prev) => ({ ...prev, [key]: value }))
    }

    function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!isValid) return

        // Demo behavior:
        // - No backend in this sales demo.
        // - We still provide a realistic form UX and validation.
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur">
                <p className="text-base font-semibold text-slate-950">Thanks — we’ve got your message.</p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                    We’ll respond within 1 business day. If it’s urgent, call us on <span className="font-semibold">021 383 312</span>.
                </p>
            </div>
        )
    }

    return (
        <form
            onSubmit={onSubmit}
            className="rounded-2xl border border-slate-200/70 bg-white/70 p-6 shadow-sm shadow-slate-900/5 ring-1 ring-slate-200/60 backdrop-blur"
        >
            <div className="grid gap-4">
                <div className="grid gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-slate-900">
                        Name
                    </label>
                    <input
                        id="name"
                        name="name"
                        autoComplete="name"
                        value={state.name}
                        onChange={(e) => onChange('name', e.target.value)}
                        className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="Your name"
                        required
                    />
                </div>

                <div className="grid gap-2 sm:grid-cols-2">
                    <div className="grid gap-2">
                        <label htmlFor="email" className="text-sm font-medium text-slate-900">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            value={state.email}
                            onChange={(e) => onChange('email', e.target.value)}
                            className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            placeholder="you@business.co.nz"
                            required
                        />
                    </div>

                    <div className="grid gap-2">
                        <label htmlFor="phone" className="text-sm font-medium text-slate-900">
                            Phone (optional)
                        </label>
                        <input
                            id="phone"
                            name="phone"
                            type="tel"
                            autoComplete="tel"
                            value={state.phone}
                            onChange={(e) => onChange('phone', e.target.value)}
                            className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            placeholder="021 000 0000"
                        />
                    </div>
                </div>

                <div className="grid gap-2">
                    <label htmlFor="message" className="text-sm font-medium text-slate-900">
                        What would you like help with?
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        value={state.message}
                        onChange={(e) => onChange('message', e.target.value)}
                        className="resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        placeholder="e.g., GST & filing, forecasting, Xero tidy-up, tax planning for the year ahead…"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={!isValid}
                    className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-b from-emerald-500 to-emerald-700 px-5 text-sm font-semibold text-white shadow-sm shadow-emerald-700/20 transition hover:to-emerald-800 hover:shadow-md disabled:cursor-not-allowed disabled:bg-slate-200 disabled:bg-none disabled:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                >
                    Send message
                </button>

                <p className="text-xs leading-5 text-slate-600">
                    This is a demo form for the sales site. In production, submissions can be emailed to your inbox or stored securely.
                </p>
            </div>
        </form>
    )
}
