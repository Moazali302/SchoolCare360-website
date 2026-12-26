import { SchoolMonth } from '../shared/models/home-sections.model';

/** Example session that starts in April. */
export const SCHOOL_YEAR: SchoolMonth[] = [
  {
    short: 'Apr',
    title: 'A new session opens',
    tasks: [
      { task: 'Approve admissions', owner: 'Office' },
      { task: 'Set classes and fees', owner: 'Admin' },
      { task: 'Hand out ID cards', owner: 'Class teachers' },
    ],
  },
  {
    short: 'May',
    title: 'Routines settle in',
    tasks: [
      { task: 'Publish timetables', owner: 'Admin' },
      { task: 'Issue the first vouchers', owner: 'Accounts' },
      { task: 'Invite parents to the portal', owner: 'Office' },
    ],
  },
  {
    short: 'Jun',
    title: 'Summer break begins',
    tasks: [
      { task: 'Announce the holidays', owner: 'Principal' },
      { task: 'Send vouchers ahead of time', owner: 'Accounts' },
      { task: 'Post holiday homework', owner: 'Teachers' },
    ],
  },
  {
    short: 'Jul',
    title: 'The office catches up',
    tasks: [
      { task: 'Follow up unpaid dues', owner: 'Accounts' },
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
      { task: 'Share the term calendar', owner: 'Admin' },
    ],
  },
  {
    short: 'Sep',
    title: 'First tests',
    tasks: [
      { task: 'Enter test marks', owner: 'Teachers' },
      { task: 'Message parents of weak subjects', owner: 'Teachers' },
      { task: 'Hold parent meetings', owner: 'Principal' },
    ],
  },
  {
    short: 'Oct',
    title: 'Mid-term',
    tasks: [
      { task: 'Publish the exam schedule', owner: 'Admin' },
      { task: 'Print roll slips', owner: 'Office' },
      { task: 'Enter marks', owner: 'Teachers' },
    ],
  },
  {
    short: 'Nov',
    title: 'Results go home',
    tasks: [
      { task: 'Publish result cards', owner: 'Principal' },
      { task: 'Print a class set', owner: 'Office' },
      { task: 'Review class averages', owner: 'Teachers' },
    ],
  },
  {
    short: 'Dec',
    title: 'Winter break',
    tasks: [
      { task: 'Announce the dates', owner: 'Principal' },
      { task: 'Close the month’s collection', owner: 'Accounts' },
      { task: 'Pay staff salaries', owner: 'Accounts' },
    ],
  },
  {
    short: 'Jan',
    title: 'Second half',
    tasks: [
      { task: 'Revise timetables', owner: 'Admin' },
      { task: 'Clear open complaints', owner: 'Office' },
      { task: 'Remind families with dues', owner: 'Accounts' },
    ],
  },
  {
    short: 'Feb',
    title: 'Exam season',
    tasks: [
      { task: 'Announce final exams', owner: 'Principal' },
      { task: 'Check attendance shortfalls', owner: 'Teachers' },
      { task: 'Prepare papers and rooms', owner: 'Office' },
    ],
  },
  {
    short: 'Mar',
    title: 'Year end',
    tasks: [
      { task: 'Publish final results', owner: 'Principal' },
      { task: 'Promote classes', owner: 'Admin' },
      { task: 'Carry balances forward', owner: 'Accounts' },
    ],
  },
];
