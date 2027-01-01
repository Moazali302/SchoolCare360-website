import { FeeMonth } from '../shared/models/home-sections.model';

/** Sample figures in rupees. The last month is the one the sample voucher belongs to. */
export const FEE_MONTHS: FeeMonth[] = [
  { name: 'July', collected: 1520000, pending: 460000, overdue: 420000 },
  { name: 'August', collected: 1610000, pending: 440000, overdue: 350000 },
  { name: 'September', collected: 1480000, pending: 490000, overdue: 430000 },
  { name: 'October', collected: 1690000, pending: 410000, overdue: 300000 },
  { name: 'November', collected: 1750000, pending: 370000, overdue: 280000 },
  { name: 'December', collected: 1728000, pending: 360000, overdue: 312000 },
];

export const SAMPLE_VOUCHER = {
  school: 'Crescent Model School',
  period: 'Fee voucher, December 2026',
  student: { name: 'Ayaan Malik', className: '6-A' },
  lines: [
    { label: 'Tuition', amount: 6500 },
    { label: 'Exam fee', amount: 800 },
    { label: 'Monthly discount', amount: -500 },
  ],
  total: 6800,
};

/** How the family paid, as the office records it. */
export const PAYMENT_METHODS = [
  { name: 'Cash', paidBy: 'in cash' },
  { name: 'Bank transfer', paidBy: 'by bank transfer' },
  { name: 'JazzCash', paidBy: 'by JazzCash' },
  { name: 'EasyPaisa', paidBy: 'by EasyPaisa' },
];

export const PAYMENT_STEPS = [
  'Voucher issued',
  'Payment recorded',
  'Family notified',
  'Analytics updated',
];
