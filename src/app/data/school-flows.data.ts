import { SchoolFlow } from '../shared/models/home-sections.model';

/** How each job runs in the portal today. */
export const SCHOOL_FLOWS: SchoolFlow[] = [
  {
    name: 'Monthly fees',
    icon: 'voucher',
    steps: [
      {
        who: 'Office',
        title: 'Generate vouchers',
        description: 'One click prepares the month’s voucher for every student.',
      },
      {
        who: 'SchoolCare360',
        title: 'Work out the amount',
        description: 'Discounts, extra charges, fines and earlier balances are added.',
      },
      {
        who: 'Family',
        title: 'Open the voucher',
        description: 'A notification arrives and the PDF can be downloaded.',
      },
      {
        who: 'Office',
        title: 'Record the payment',
        description: 'Full or part payment. The family sees the new balance.',
      },
    ],
  },
  {
    name: 'Daily attendance',
    icon: 'attendance',
    steps: [
      {
        who: 'Teacher',
        title: 'Open the period',
        description: 'The class list is ready from the timetable.',
      },
      {
        who: 'Teacher',
        title: 'Submit the register',
        description: 'Present, absent or leave for each student, sent once.',
      },
      {
        who: 'Family',
        title: 'Get notified',
        description: 'The family of an absent student sees it in the portal.',
      },
      {
        who: 'Office',
        title: 'Check the day',
        description: 'Pending registers stand out and mistakes can be corrected.',
      },
    ],
  },
  {
    name: 'Exams',
    icon: 'star',
    steps: [
      {
        who: 'Office',
        title: 'Publish the date sheet',
        description: 'Each paper gets a date, a time and a teacher.',
      },
      {
        who: 'Teacher',
        title: 'Enter the marks',
        description: 'Only for their own papers, then submit for review.',
      },
      {
        who: 'Office',
        title: 'Approve or return',
        description: 'A paper with a mistake goes back with a note.',
      },
      {
        who: 'Family',
        title: 'See the result',
        description: 'Marks, grade, class average and position.',
      },
    ],
  },
  {
    name: 'New admission',
    icon: 'people',
    steps: [
      {
        who: 'Office',
        title: 'Save the inquiry',
        description: 'Child, parent, class and when to call again.',
      },
      {
        who: 'SchoolCare360',
        title: 'Show who to call',
        description: 'Calls for today and late calls are listed first.',
      },
      {
        who: 'Office',
        title: 'Admit the student',
        description: 'The inquiry turns into a student record.',
      },
      {
        who: 'Family',
        title: 'Receive the login',
        description: 'A welcome email opens the family’s portal.',
      },
    ],
  },
  {
    name: 'Teacher on leave',
    icon: 'calendar',
    steps: [
      {
        who: 'Teacher',
        title: 'Ask for leave',
        description: 'Dates, type and reason from any device.',
      },
      {
        who: 'Office',
        title: 'Approve it',
        description: 'The teacher gets the decision at once.',
      },
      {
        who: 'SchoolCare360',
        title: 'Find substitutes',
        description: 'Each period goes to a free teacher, same subject first.',
      },
      {
        who: 'Substitute',
        title: 'Take the class',
        description: 'The period and its register are under My Duties.',
      },
    ],
  },
];
