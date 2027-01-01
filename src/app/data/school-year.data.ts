import { SchoolMonth } from '../shared/models/home-sections.model';

/** Example session that starts in April. */
export const SCHOOL_YEAR: SchoolMonth[] = [
  {
    short: 'Apr',
    title: 'A new session opens',
    tasks: [
      { task: 'Turn inquiries into admissions', owner: 'Office' },
      { task: 'Set classes and fees', owner: 'Admin' },
      { task: 'Send portal logins', owner: 'Office' },
    ],
  },
  {
    short: 'May',
    title: 'Routines settle in',
    tasks: [
      { task: 'Publish timetables', owner: 'Admin' },
      { task: 'Issue the first vouchers', owner: 'Office' },
      { task: 'Group brothers and sisters', owner: 'Office' },
    ],
  },
  {
    short: 'Jun',
    title: 'Summer break begins',
    tasks: [
      { task: 'Announce the holidays', owner: 'Principal' },
      { task: 'Issue vouchers ahead of time', owner: 'Office' },
      { task: 'Add remarks for families', owner: 'Teachers' },
    ],
  },
  {
    short: 'Jul',
    title: 'The office catches up',
    tasks: [
      { task: 'Follow up unpaid dues', owner: 'Office' },
      { task: 'Update staff records', owner: 'Admin' },
      { task: 'Plan the next term', owner: 'Principal' },
    ],
  },
  {
    short: 'Aug',
    title: 'Back to class',
    tasks: [
      { task: 'Restart daily attendance', owner: 'Teachers' },
      { task: 'Admit late joiners', owner: 'Office' },
      { task: 'Update the timetable', owner: 'Admin' },
    ],
  },
  {
    short: 'Sep',
    title: 'First tests',
    tasks: [
      { task: 'Enter test marks', owner: 'Teachers' },
      { task: 'See who needs attention', owner: 'Teachers' },
      { task: 'Hold parent meetings', owner: 'Principal' },
    ],
  },
  {
    short: 'Oct',
    title: 'Mid-term',
    tasks: [
      { task: 'Publish the date sheet', owner: 'Admin' },
      { task: 'Print admit cards', owner: 'Office' },
      { task: 'Enter marks', owner: 'Teachers' },
    ],
  },
  {
    short: 'Nov',
    title: 'Results go home',
    tasks: [
      { task: 'Approve and publish results', owner: 'Principal' },
      { task: 'Print result cards', owner: 'Office' },
      { task: 'Review class averages', owner: 'Teachers' },
    ],
  },
  {
    short: 'Dec',
    title: 'Winter break',
    tasks: [
      { task: 'Announce the dates', owner: 'Principal' },
      { task: 'Review the month’s collection', owner: 'Principal' },
      { task: 'Complete board registration', owner: 'Office' },
    ],
  },
  {
    short: 'Jan',
    title: 'Second half',
    tasks: [
      { task: 'Revise timetables', owner: 'Admin' },
      { task: 'Clear open complaints', owner: 'Office' },
      { task: 'Follow up overdue fees', owner: 'Office' },
    ],
  },
  {
    short: 'Feb',
    title: 'Exam season',
    tasks: [
      { task: 'Announce final exams', owner: 'Principal' },
      { task: 'Check attendance shortfalls', owner: 'Teachers' },
      { task: 'Make the seating plan', owner: 'Office' },
    ],
  },
  {
    short: 'Mar',
    title: 'Year end',
    tasks: [
      { task: 'Publish final results', owner: 'Principal' },
      { task: 'Print certificates', owner: 'Office' },
      { task: 'Take inquiries for April', owner: 'Office' },
    ],
  },
];
