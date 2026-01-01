import type { ReactNode } from 'react'
import { Container } from '@/components/Container'

export function Section({
    id,
    eyebrow,
    title,
    description,
    children,
    className = '',
}: {
    id?: string
    eyebrow?: string
    title: string
    description?: string
    children: ReactNode
    className?: string
}) {
    return (
        <section id={id} className={`bg-white py-16 sm:py-24 ${className}`}>
            <Container>
                <div className="max-w-2xl">
                    {eyebrow ? (
                        <p className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold tracking-wide text-emerald-800 ring-1 ring-emerald-100">
                            {eyebrow}
                        </p>
                    ) : null}
                    <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
                        {title}
                    </h2>
                    {description ? (
                        <p className="mt-4 text-pretty text-base leading-7 text-slate-700 sm:text-lg">{description}</p>
                    ) : null}
                </div>

                <div className="mt-10">{children}</div>
            </Container>
        </section>
    )
}
