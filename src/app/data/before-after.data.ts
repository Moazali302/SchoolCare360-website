import { JobComparison } from '../shared/models/home-sections.model';

export const JOB_COMPARISONS: JobComparison[] = [
  {
    job: 'A child is absent',
    manual: ['Mark the register', 'Carry it to the office', 'Look up the number', 'Call home'],
    withApp: ['Mark the class', 'Family is notified'],
  },
  {
    job: 'Three siblings, one fee',
    manual: ['Find three cards', 'Add them up', 'Work out the discount', 'Write three receipts'],
    withApp: ['Open the family', 'Take one payment'],
  },
  {
    job: 'Who has not paid?',
    manual: ['Open the fee register', 'Check page by page', 'Write out a list'],
    withApp: ['Open the dues list'],
  },
  {
    job: 'Making result cards',
    manual: ['Collect mark sheets', 'Copy into Excel', 'Total and check', 'Type each card'],
    withApp: ['Teachers enter marks', 'Print the class'],
  },
  {
    job: 'The owner is travelling',
    manual: ['Call the office', 'Wait for the figures'],
    withApp: ['Open the dashboard'],
  },
];
