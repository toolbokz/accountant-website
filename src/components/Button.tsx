import Link from 'next/link'
import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'

type Props = {
    variant?: Variant
} & ComponentProps<typeof Link>

export function Button({ variant = 'primary', className = '', ...props }: Props) {
    const base =
        'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2'

    const styles =
        variant === 'primary'
            ? 'bg-slate-950 text-white shadow-sm hover:bg-slate-800'
            : 'border border-slate-200 bg-white text-slate-700 shadow-sm hover:border-slate-300 hover:bg-slate-50'

    return <Link className={`${base} ${styles} ${className}`} {...props} />
}
