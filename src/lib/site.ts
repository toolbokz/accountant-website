export const site = {
    name: 'Good for Business – Accountants & Business Advisors',
    shortName: 'Good for Business',
    locationLine: 'Auckland, New Zealand',
    address: {
        line1: '117/125 Saint Georges Bay Road',
        line2: 'Parnell, Auckland 1052, New Zealand',
    },
    phone: '021 383 312',
    phoneHref: 'tel:+6421383312',
    rating: {
        value: 5.0,
        count: 20,
        source: 'Google reviews',
    },
    hours: 'Monday–Friday, 8am–5pm',
    emailSuggested: 'hello@goodforbusiness.co.nz',
}

export const nav = [
    { label: 'Services', href: '#services' },
    { label: 'Why us', href: '#why' },
    { label: 'About', href: '#about' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
] as const
