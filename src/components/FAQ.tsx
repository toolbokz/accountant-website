'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '@/lib/site'

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null)

    return (
        <div className="mx-auto max-w-3xl divide-y divide-slate-200">
            {faqs.map((faq, i) => {
                const isOpen = openIndex === i
                return (
                    <div key={i} className="py-6">
                        <button
                            onClick={() => setOpenIndex(isOpen ? null : i)}
                            className="flex w-full items-start justify-between gap-4 text-left"
                        >
                            <span className="text-base font-semibold text-slate-950 sm:text-lg">
                                {faq.question}
                            </span>
                            <ChevronDown
                                className={`mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            />
                        </button>
                        <div
                            className={`grid transition-all duration-300 ${isOpen ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                        >
                            <div className="overflow-hidden">
                                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
