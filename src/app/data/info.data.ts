import { PRICING_PLANS } from './pricing.data';

const planPrices = PRICING_PLANS.map(
  ({ name, price, features }) =>
    `${name} is Rs ${price.toLocaleString('en-US')} a month (${features[0].toLowerCase()})`,
).join(', ');

export const DOCS = {
  title: 'Documentation',
  subtitle: 'Choose your role and follow the steps. No technical knowledge needed.',
  guides: [
    {
      id: 'admin',
      role: 'School Admin',
      steps: [
        { title: 'Sign in', description: 'Use email, password and the code sent to your email.' },
        { title: 'Add people', description: 'Create teacher and student profiles.' },
        { title: 'Assign classes', description: 'Link each teacher to subjects and classes.' },
        { title: 'Run the school', description: 'Track attendance and fees, and finalize results.' },
      ],
    },
    {
      id: 'teacher',
      role: 'Teacher',
      steps: [
        { title: 'Sign in', description: 'You land directly on your teacher dashboard.' },
        { title: 'Check in', description: 'Mark your own attendance with time and location.' },
        { title: 'Mark your class', description: 'Open the class list and record attendance.' },
        { title: 'Submit results', description: 'Enter marks and send them for approval.' },
      ],
    },
    {
      id: 'family',
      role: 'Student / Parent',
      steps: [
        { title: 'Sign in', description: 'Open your student portal.' },
        { title: 'Check timetable', description: 'See classes and the exam schedule.' },
        { title: 'Track progress', description: 'View attendance, fees and results.' },
        { title: 'Raise a concern', description: 'Send a complaint to the school.' },
      ],
    },
  ],
};

export const SECURITY = {
  title: 'Your data stays yours, and stays safe',
  subtitle:
    'A school holds children’s records and family fee details. We treat that as a trust, and protect it at every step.',
  items: [
    { title: 'Separate data for every school', description: 'Each school’s information is kept apart from every other school’s. Staff, students and parents can never see another school’s records.' },
    { title: 'The right access for each role', description: 'Teachers, students and admins see only what their role allows. Rules are checked on the server too, so hiding a button is never the only protection.' },
    { title: 'Verified sign-in', description: 'Every login needs a password and a one-time code sent to the user’s email. Passwords are stored in protected form, not as plain text.' },
    { title: 'Your records are never deleted', description: 'If access to a school is paused, for example for a pending payment, its data is kept and not erased.' },
  ],
};

export const PARTNER = {
  title: 'A relationship, not a one-time purchase',
  description:
    'Schools change: new classes arrive, staff come and go, and enrollment grows. Your system should grow calmly with you, without a restart every time.',
  points: [
    { title: 'Start easy.', description: 'See a demo, then try SchoolCare360 free for 15 days.' },
    { title: 'Never feel alone.', description: 'A personal assistant is there for your questions.' },
    { title: 'Grow without disruption.', description: 'Move from Basic to Advanced or Premium as your school grows.' },
    { title: 'Stay informed.', description: 'New features and maintenance notices reach you inside your portal.' },
  ],
  closing: 'Your school’s records deserve the care you give your students.',
  cta: 'Request Demo',
};

export const FAQ = {
  title: 'Before you ask the principal',
  items: [
    {
      question: 'What is SchoolCare360?',
      answer:
        'SchoolCare360 is an online school management system, also called an education management system, built for schools in Pakistan. It keeps attendance, fees, exams, timetables, leave, complaints and parent communication in one place, with logins for school admins, teachers and families.',
    },
    {
      question: 'How much does the school management system cost?',
      answer: `${planPrices}. Every plan includes a 15-day free trial.`,
    },
    {
      question: 'Do parents have to install anything?',
      answer:
        'No. The parent portal opens in the phone’s browser, and notices can arrive on WhatsApp or email.',
    },
    {
      question: 'Is there a mobile app?',
      answer:
        'Not yet. It is planned, and the preview above shows where the design is heading. The portals already work in a phone browser.',
    },
    {
      question: 'Can a parent with three children use one login?',
      answer:
        'Yes. Each child appears under the same account with their own attendance, fees and results.',
    },
    {
      question: 'Can we keep taking cash?',
      answer:
        'Yes. The office records a cash payment against the voucher, and the family sees it as paid just like a wallet payment.',
    },
    {
      question: 'How does GPS attendance work?',
      answer:
        'When a teacher checks in, the phone’s location is compared with the campus. A check-in from elsewhere isn’t accepted.',
    },
    {
      question: 'Is our data kept apart from other schools?',
      answer:
        'Yes. Each school works in its own space, and its users can only open that school’s records.',
    },
  ],
};
