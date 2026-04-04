import type { ReactNode } from 'react'
import { Container } from '@/components/Container'

export function Section({
    id,
    eyebrow,
    title,
    description,
    children,
    className = '',
    centered = false,
}: {
    id?: string
    eyebrow?: string
    title: string
    description?: string
    children: ReactNode
    className?: string
    centered?: boolean
}) {
    return (
        <section id={id} className={`py-20 sm:py-28 ${className}`}>
            <Container>
                <div className={centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
                    {eyebrow ? (
                        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
                            {eyebrow}
                        </p>
                    ) : null}
                    <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
                        {title}
                    </h2>
                    {description ? (
                        <p className="mt-5 text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                            {description}
                        </p>
                    ) : null}
                </div>

                <div className="mt-14">{children}</div>
            </Container>
        </section>
    )
}
