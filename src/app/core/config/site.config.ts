export const SITE = {
  name: 'SchoolCare360',
  /** Canonical address. Keep public/robots.txt and public/sitemap.xml on the same domain. */
  url: 'https://schoolcare360.vercel.app',
  description:
    'SchoolCare360 is a school management system for Pakistan: admissions, attendance, fees, exams, timetables and a portal for parents. Try it free for 15 days.',
  logo: '/favicon.svg',
  defaultOgImage: '/images/og-default.jpg',
  locale: 'en_PK',
  portalUrl: 'https://schoolcare-portal.vercel.app/auth/login',
  email: 'taleemhub2026@gmail.com',
  phone: '+92 3164044369',
  phoneHref: 'tel:+923164044369',
  phoneLocal: '0316 4044369',
  whatsappUrl: 'https://wa.me/923164044369',
  /** Add a page address and its icon opens it. Until then it shows an "opening soon" note. */
  social: [
    { name: 'Facebook', icon: 'facebook', url: '' },
    { name: 'Instagram', icon: 'instagram', url: '' },
    { name: 'TikTok', icon: 'tiktok', url: '' },
    { name: 'LinkedIn', icon: 'linkedin', url: '' },
  ],
} as const;
