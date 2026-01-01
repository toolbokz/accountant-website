'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

// Design notes:
// - Subtle, premium motion: fade + small slide.
// - Respects reduced motion preferences.
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
    const ref = useRef<HTMLDivElement | null>(null)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const node = ref.current
        if (!node) return

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (prefersReducedMotion) {
            setVisible(true)
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry?.isIntersecting) {
                    setVisible(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.2 }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            className={
                className +
                ' transition duration-700 will-change-transform ' +
                (visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2')
            }
        >
            {children}
        </div>
    )
}
