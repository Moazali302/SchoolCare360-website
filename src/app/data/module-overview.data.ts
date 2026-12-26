import { ModuleLink } from '../shared/models/home-sections.model';

export const MODULE_LINKS: ModuleLink[] = [
  {
    title: 'Attendance',
    description: 'Marked in class, seen at home at once.',
    icon: 'attendance',
    fragment: 'attendance',
    record: { label: 'Today', value: 'Present' },
  },
  {
    title: 'Fees',
    description: 'One voucher, paid by wallet or in cash.',
    icon: 'voucher',
    fragment: 'fees',
    record: { label: 'December fee', value: 'Paid' },
  },
  {
    title: 'Exams',
    description: 'Marks go in once and results follow.',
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
    title: 'Homework',
    description: 'Posted in class, read at home.',
    icon: 'book',
    fragment: 'list',
    area: 1,
    record: { label: 'Due tomorrow', value: 'Exercise 4.2' },
  },
  {
    title: 'Notices',
    description: 'Sent only to the families concerned.',
    icon: 'megaphone',
    fragment: 'list',
    area: 3,
    record: { label: 'Last notice', value: 'Winter break' },
  },
  {
    title: 'Staff',
    description: 'Teachers, their classes and their pay.',
    icon: 'staff',
    fragment: 'list',
    area: 0,
    record: { label: 'Class teacher', value: 'Ms. Rabia' },
  },
  {
    title: 'Print room',
    description: 'Cards and vouchers, already filled in.',
    icon: 'printer',
    fragment: 'print',
    record: { label: 'ID card', value: 'Ready' },
  },
];
