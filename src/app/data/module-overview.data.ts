import { ModuleLink } from '../shared/models/home-sections.model';

export const MODULE_LINKS: ModuleLink[] = [
  {
    title: 'Attendance',
    description: 'A register for every period, seen by the office and the family.',
    icon: 'attendance',
    fragment: 'attendance',
    record: { label: 'Today', value: 'Present' },
  },
  {
    title: 'Fees',
    description: 'Vouchers, part payments and balances.',
    icon: 'voucher',
    fragment: 'fees',
    record: { label: 'December fee', value: 'Paid' },
  },
  {
    title: 'Exams',
    description: 'Date sheet, marks, approval and results.',
    icon: 'star',
    fragment: 'modules',
    record: { label: 'Mid-term', value: '85%' },
  },
  {
    title: 'Timetables',
    description: 'Every class and teacher on one plan.',
    icon: 'clock',
    fragment: 'modules',
    record: { label: 'Next period', value: 'Science' },
  },
  {
    title: 'Admissions',
    description: 'From the first inquiry to a student record.',
    icon: 'people',
    fragment: 'list',
    area: 0,
    record: { label: 'Admitted', value: '1 April' },
  },
  {
    title: 'Announcements',
    description: 'For everyone, or only those concerned.',
    icon: 'megaphone',
    fragment: 'modules',
    record: { label: 'Last notice', value: 'Winter break' },
  },
  {
    title: 'Leaves',
    description: 'Asked online and answered online.',
    icon: 'calendar',
    fragment: 'modules',
    record: { label: '14 October', value: 'Leave approved' },
  },
  {
    title: 'Certificates and cards',
    description: 'Filled in from the record, ready to print.',
    icon: 'printer',
    fragment: 'print',
    record: { label: 'Result card', value: 'Ready' },
  },
];
