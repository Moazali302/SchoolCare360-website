import { PlanComparisonRow, PricingPlan } from '../shared/models/home-content.model';

export const PRICING_HEADER = {
  title: 'Simple monthly plans',
  subtitle: 'Every plan includes a 15-day free trial and a personal assistant for your queries.',
  cta: 'Start free trial',
};

/** Prices, limits and features are those of the API: package-pricing, school-plan and plan-feature constants. */
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: 2500,
    features: [
      'Up to 150 students',
      'Student and teacher records',
      'Attendance, fees and vouchers',
      'Exams, timetable and announcements',
    ],
  },
  {
    id: 'advanced',
    name: 'Advanced',
    price: 5000,
    recommended: true,
    features: [
      'Up to 400 students',
      'Everything in Basic',
      'Parent and student portal, leaves, complaints',
      'Admissions, family accounts, teacher attendance by location',
      'Fee and school analytics',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 9000,
    features: [
      'Up to 1,000 students',
      'Everything in Advanced',
      'Certificates, admit cards and result cards',
      'Exam seating, substitutions, board registration',
    ],
  },
];

/** Values are ordered the same way as PRICING_PLANS (Basic, Advanced, Premium). */
export const PLAN_COMPARISON: PlanComparisonRow[] = [
  { feature: 'Students', values: ['150', '400', '1,000'] },
  { feature: 'Attendance, fees, exams, timetable', values: ['Yes', 'Yes', 'Yes'] },
  { feature: 'Parent and student portal', values: ['No', 'Yes', 'Yes'] },
  { feature: 'Leaves and complaints', values: ['No', 'Yes', 'Yes'] },
  { feature: 'Admissions and family accounts', values: ['No', 'Yes', 'Yes'] },
  { feature: 'Teacher attendance by location', values: ['No', 'Yes', 'Yes'] },
  { feature: 'Analytics', values: ['No', 'Yes', 'Yes'] },
  { feature: 'Certificates, admit cards and result cards', values: ['No', 'No', 'Yes'] },
  { feature: 'Substitutions, exam seating, board registration', values: ['No', 'No', 'Yes'] },
];
