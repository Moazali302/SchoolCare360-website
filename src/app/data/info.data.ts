import { PRICING_PLANS } from './pricing.data';

const planPrices = PRICING_PLANS.map(
  ({ name, price, features }) =>
    `${name} is Rs ${price.toLocaleString('en-US')} a month (${features[0].toLowerCase()})`,
).join(', ');

export const FAQ = {
  title: 'Questions schools ask us',
  items: [
    {
      question: 'What is SchoolCare360?',
      answer:
        'SchoolCare360 is an online school management system, also called an education management system, built for schools in Pakistan. It keeps admissions, attendance, fees, exams, timetables, leaves and complaints in one place, with separate portals for the school office, teachers and families.',
    },
    {
      question: 'How much does the school management system cost?',
      answer: `${planPrices}. Every school starts with a 15-day free trial.`,
    },
    {
      question: 'Do parents have to install anything?',
      answer:
        'No. The parent portal opens in the browser of any phone. Sign-in uses an email address, a password and a one-time code sent to that email.',
    },
    {
      question: 'Is there a mobile app?',
      answer:
        'There is no separate app to install. All three portals work in the browser of any phone.',
    },
    {
      question: 'Can a parent with three children use one login?',
      answer:
        'Yes, on Advanced and Premium. The school joins the children in a family account, and the parent switches between them without signing in again.',
    },
    {
      question: 'How do parents pay the fee?',
      answer:
        'The way they pay you now: cash, bank transfer, JazzCash or EasyPaisa. The office records the payment on the voucher and the family sees it in their portal. The portal itself does not take online payments.',
    },
    {
      question: 'Are messages sent on WhatsApp or SMS?',
      answer:
        'No. Notifications appear under the bell inside each portal: absences, vouchers, fee reminders, results, leaves, timetable changes and announcements.',
    },
    {
      question: 'How does GPS attendance work?',
      answer:
        'When a teacher checks in, the phone’s location is compared with the campus area set by the school. From outside that area the teacher has to give a reason, and the admin accepts or rejects it.',
    },
    {
      question: 'Is our data kept apart from other schools?',
      answer:
        'Yes. Each school works in its own space, and its users can only open that school’s records.',
    },
  ],
};
