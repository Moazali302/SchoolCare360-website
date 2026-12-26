import { RolePanel } from '../shared/models/home-sections.model';

export const ROLES: RolePanel[] = [
  {
    name: 'Owner or principal',
    summary: 'Know how the day is going before the first meeting.',
    points: [
      'Collections, dues and attendance together',
      'Complaints sorted by priority',
      'Reports without chasing anyone',
    ],
    figures: [
      { label: 'Present today', value: '94%' },
      { label: 'Collected', value: '72%' },
      { label: 'Open complaints', value: '4' },
    ],
  },
  {
    name: 'Accounts office',
    summary: 'Fewer queues at the counter and no sums to redo at closing.',
    points: [
      'Vouchers for a whole class at once',
      'Brothers and sisters under one family',
      'Salaries and expenses in the same books',
    ],
    figures: [
      { label: 'Voucher', value: 'Rs 6,800' },
      { label: 'Method', value: 'Cash' },
      { label: 'Status', value: 'Paid' },
    ],
  },
  {
    name: 'Teacher',
    summary: 'Mark it once and get back to the lesson.',
    points: [
      'Attendance from any phone or laptop',
      'Marks go straight to the result card',
      'Homework posted to the whole class',
    ],
    figures: [
      { label: 'Class', value: '6-A' },
      { label: 'Next period', value: 'Science' },
      { label: 'Marks to enter', value: '1 test' },
    ],
  },
  {
    name: 'Parent',
    summary: 'See how each child is doing without calling the office.',
    points: [
      'Absence notices the same morning',
      'Fees, receipts and results together',
      'Complaints with a reply you can follow',
    ],
    figures: [
      { label: 'Ayaan', value: 'In school' },
      { label: 'Zoya', value: 'In school' },
      { label: 'Fee due', value: '28 Dec' },
    ],
  },
];
