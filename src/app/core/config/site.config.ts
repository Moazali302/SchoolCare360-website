export const SITE = {
  name: 'SchoolCare360',
  url: 'https://taleem-hub-website.vercel.app',
  description:
    'SchoolCare360 is a school management platform for attendance, fees, exams, timetables and parent communication, built for schools in Pakistan.',
  defaultOgImage: '/images/og-default.jpg',
  locale: 'en_PK',
  portalUrl: 'https://taleem-hub-portal.vercel.app/',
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
