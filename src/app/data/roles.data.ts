import { RolePanel } from '../shared/models/home-sections.model';

export const ROLES: RolePanel[] = [
  {
    name: 'Owner or principal',
    summary: 'Know how the day is going before the first meeting.',
    points: [
      'Students, staff, fees and complaints on one dashboard',
      'Results go out only after approval',
      'Collection by month and by class',
    ],
    figures: [
      { label: 'Teachers present', value: '16 of 18' },
      { label: 'Collected', value: '61%' },
      { label: 'Open complaints', value: '3' },
    ],
  },
  {
    name: 'School office',
    summary: 'Less writing at the counter and no sums to redo at closing.',
    points: [
      'Vouchers for the whole school in one click',
      'One payment for all children of a family',
      'Admission calls due today, listed for you',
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
      'Registers and marks from any phone or laptop',
      'Students who need attention are pointed out',
      'Leaves, duties and the timetable in one place',
    ],
    figures: [
      { label: 'Class', value: '6-A' },
      { label: 'Next period', value: 'Science' },
      { label: 'Papers to mark', value: '1' },
    ],
  },
  {
    name: 'Parent or student',
    summary: 'See how each child is doing without calling the office.',
    points: [
      'A notification when a child is marked absent',
      'Vouchers, results and date sheet to download',
      'Switch between children without signing in again',
    ],
    figures: [
      { label: 'Attendance', value: '94%' },
      { label: 'Last result', value: '85%' },
      { label: 'Fee due', value: '10 Dec' },
    ],
  },
];
