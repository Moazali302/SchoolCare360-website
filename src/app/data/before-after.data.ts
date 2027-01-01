import { JobComparison } from '../shared/models/home-sections.model';

export const JOB_COMPARISONS: JobComparison[] = [
  {
    job: 'A child is absent',
    manual: ['Mark the register', 'Carry it to the office', 'Look up the number', 'Call home'],
    withApp: ['Submit the register', 'Family is notified'],
  },
  {
    job: 'Fee vouchers for the month',
    manual: ['Open the fee register', 'Add dues and fines', 'Write each voucher', 'Send them home'],
    withApp: ['Generate vouchers', 'Families open them'],
  },
  {
    job: 'Three children, one payment',
    manual: ['Find three cards', 'Add them up', 'Write three receipts'],
    withApp: ['Open the family', 'Record one payment'],
  },
  {
    job: 'A teacher is on leave',
    manual: ['Check the timetable', 'Ask who is free', 'Send someone to each class'],
    withApp: ['Approve the leave'],
  },
  {
    job: 'Making result cards',
    manual: ['Collect mark sheets', 'Copy into Excel', 'Total and check', 'Type each card'],
    withApp: ['Approve the marks', 'Print the class'],
  },
];
