import Link from 'next/link'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

type Props = {
    variant?: Variant
} & ComponentProps<typeof Link>

// Design notes:
// - Strong focus styles for accessibility.
// - Primary button uses a confident accent; secondary is neutral.
export function Button({ variant = 'primary', className = '', ...props }: Props) {
    const base =
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:translate-y-0'

    const styles =
        variant === 'primary'
            ? 'bg-gradient-to-b from-emerald-500 to-emerald-700 text-white shadow-sm shadow-emerald-700/20 hover:from-emerald-500 hover:to-emerald-800 hover:shadow-md hover:shadow-emerald-700/25 hover:-translate-y-0.5'
            : 'bg-white/70 text-slate-900 backdrop-blur ring-1 ring-slate-200/80 shadow-sm shadow-slate-900/5 hover:bg-white hover:ring-slate-300 hover:shadow-md hover:-translate-y-0.5'

    return <Link className={`${base} ${styles} ${className}`} {...props} />
}
