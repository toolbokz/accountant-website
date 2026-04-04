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
    hours: 'Monday–Friday, 8 am – 5 pm',
    emailSuggested: 'hello@goodforbusiness.co.nz',
}

export const nav = [
    { label: 'Services', href: '#services' },
    { label: 'How we work', href: '#process' },
    { label: 'Why us', href: '#why' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
] as const

export const services = [
    {
        icon: 'Calculator' as const,
        title: 'Accounting & Compliance',
        description:
            'Monthly or quarterly reporting, annual accounts, and confidence that your obligations are handled properly — without the stress.',
    },
    {
        icon: 'FileText' as const,
        title: 'Tax Planning & IRD Support',
        description:
            'Forward-looking tax planning, IRD liaison, and practical guidance so there are no surprises at year-end.',
    },
    {
        icon: 'TrendingUp' as const,
        title: 'Business Advisory & Strategy',
        description:
            'Cash flow, pricing, profitability, and decision support — grounded in your real numbers and your real goals.',
    },
    {
        icon: 'Cloud' as const,
        title: 'Cloud Accounting (Xero)',
        description:
            'Setup, tidy-ups, training, and workflows that keep your bookkeeping simple and your reporting reliable.',
    },
    {
        icon: 'Briefcase' as const,
        title: 'Sole Trader Support',
        description:
            'Straightforward support for GST, income tax, and staying on top of compliance while you focus on the work.',
    },
    {
        icon: 'Building2' as const,
        title: 'SMEs & Startups',
        description:
            'Growing pains, systems, forecasting, and planning — with an advisor who can keep up with change.',
    },
]

export const stats = [
    { value: '15+', label: 'Years of experience' },
    { value: '500+', label: 'Businesses supported' },
    { value: '5.0', label: 'Google rating' },
    { value: '24hr', label: 'Response time' },
]

export const processSteps = [
    {
        step: '01',
        title: 'Discovery',
        description:
            'We start with a conversation about your business, goals, and current challenges. No sales pitch — just clarity on where you stand and what you need.',
    },
    {
        step: '02',
        title: 'Setup & Streamline',
        description:
            'We set up clean systems, sort out any compliance backlogs, and establish a reporting rhythm that works for your business.',
    },
    {
        step: '03',
        title: 'Ongoing Support',
        description:
            'Proactive advisory, tax planning, and compliance support — so you can focus on running your business with confidence.',
    },
]

export const testimonials = [
    {
        quote: 'We finally feel on top of our numbers. Everything is clear, the filings are smooth, and the advice is genuinely practical.',
        name: 'Sarah M.',
        role: 'Owner, trades business',
    },
    {
        quote: 'The best part is how proactive they are. We plan ahead, understand our tax position, and make decisions with real confidence.',
        name: 'James C.',
        role: 'Founder, services company',
    },
    {
        quote: 'Friendly, responsive, and straight to the point. They helped tidy up Xero and now our reports actually mean something.',
        name: 'Rachel E.',
        role: 'Director, retail business',
    },
]

export const whyUs = [
    {
        icon: 'Shield' as const,
        title: 'Experienced advisors',
        description:
            "We've supported hundreds of NZ businesses — and tailor our approach to your industry, not a template.",
    },
    {
        icon: 'MessageCircle' as const,
        title: 'Plain-English advice',
        description:
            'We translate financials into decisions you can act on this week. No jargon, just clarity.',
    },
    {
        icon: 'Clock' as const,
        title: 'Proactive, not reactive',
        description:
            'Tax planning and reporting rhythms that keep you ahead of deadlines and surprises.',
    },
    {
        icon: 'MapPin' as const,
        title: 'NZ-focused expertise',
        description:
            'We understand IRD, GST, and the realities of running a business in New Zealand.',
    },
]

export const faqs = [
    {
        question: 'What types of businesses do you work with?',
        answer: 'We work with NZ sole traders, startups, and growing SMEs across a range of industries including trades, professional services, retail, and hospitality. If you run a small to medium business in New Zealand, we can help.',
    },
    {
        question: 'How does your pricing work?',
        answer: "We offer transparent, fixed-fee pricing based on the scope of work. No hidden charges, no surprises. We'll agree on a clear fee structure before any work begins.",
    },
    {
        question: 'Can you help me set up or fix my Xero account?',
        answer: "Absolutely. We specialise in Xero setup, clean-ups, training, and ongoing support. Whether you're starting fresh or need to sort out a messy file, we can help get things running smoothly.",
    },
    {
        question: 'How quickly do you respond to queries?',
        answer: 'We aim to respond to all enquiries within one business day. For urgent matters, you can call us directly and we will prioritise your request.',
    },
    {
        question: 'Do I need to visit your office?',
        answer: "Not at all. We work with clients remotely across New Zealand using Xero, Zoom, and email. We're based in Parnell, Auckland if you prefer face-to-face meetings.",
    },
]
