import { OfficeArea } from '../shared/models/home-sections.model';

export const OFFICE_AREAS: OfficeArea[] = [
  {
    name: 'Money',
    icon: 'money',
    features: [
      {
        title: 'Family accounts',
        description: 'Siblings share one balance and one receipt.',
        status: '2 children',
        rows: [
          { label: 'Ayaan, 6-A', value: 'Rs 6,800' },
          { label: 'Zoya, 5-B', value: 'Rs 6,200' },
          { label: 'Family total', value: 'Rs 13,000' },
        ],
      },
      {
        title: 'Dues list',
        description: 'See who owes what and send a reminder from the same row.',
        status: '3 to remind',
        rows: [
          { label: 'Qureshi family', value: 'Rs 12,400' },
          { label: 'Asif family', value: 'Rs 6,800' },
          { label: 'Javed family', value: 'Rs 5,900' },
        ],
      },
      {
        title: 'Payroll and accounts',
        description: 'Salaries, advances and expenses kept beside the fees.',
        status: 'December',
        rows: [
          { label: 'Salary', value: 'Rs 48,000' },
          { label: 'Advance', value: '− Rs 5,000' },
          { label: 'To pay', value: 'Rs 43,000' },
        ],
      },
    ],
  },
  {
    name: 'Classroom',
    icon: 'classroom',
    features: [
      {
        title: 'Staff check-in',
        description: 'Teachers check in from their phone, and only on campus.',
        status: 'GPS on',
        rows: [
          { label: 'Ms. Rabia', value: '7:41 am' },
          { label: 'Mr. Kamran', value: '7:46 am' },
          { label: 'Ms. Sana', value: '7:50 am' },
        ],
      },
      {
        title: 'Homework diary',
        description: 'Teachers post the day’s work and parents read it that afternoon.',
        status: 'Class 6-A',
        rows: [
          { label: 'Science', value: 'Chapter 7' },
          { label: 'Mathematics', value: 'Exercise 4.2' },
          { label: 'Urdu', value: 'Essay, 1 page' },
        ],
      },
      {
        title: 'Class positions',
        description: 'Worked out from the marks teachers have already entered.',
        status: 'Mid-term',
        rows: [
          { label: 'Fatima Javed', value: '90%' },
          { label: 'Ayaan Malik', value: '87%' },
          { label: 'Hamza Sheikh', value: '75%' },
        ],
      },
    ],
  },
  {
    name: 'People',
    icon: 'people',
    features: [
      {
        title: 'Online admissions',
        description: 'An enquiry form that becomes a student record once approved.',
        status: 'Open',
        rows: [
          { label: 'New enquiries', value: '12' },
          { label: 'Papers checked', value: '8' },
          { label: 'Seats confirmed', value: '5' },
        ],
      },
      {
        title: 'Class promotion',
        description: 'Move a whole class up at year end, with unpaid dues carried over.',
        status: 'March',
        rows: [
          { label: 'Class 6-A', value: 'to 7-A' },
          { label: 'Students moving', value: '32' },
          { label: 'Records kept', value: 'All' },
        ],
      },
      {
        title: 'Several campuses',
        description: 'One owner login across every branch.',
        status: '2 branches',
        rows: [
          { label: 'City campus', value: '512 students' },
          { label: 'Canal campus', value: '330 students' },
          { label: 'Together', value: '842 students' },
        ],
      },
    ],
  },
  {
    name: 'Messages',
    icon: 'messages',
    features: [
      {
        title: 'Fee reminders',
        description: 'Sent on WhatsApp or email before and after the due date.',
        status: 'On',
        rows: [
          { label: '3 days before', value: 'Reminder' },
          { label: 'On the due date', value: 'Reminder' },
          { label: '5 days after', value: 'Follow-up' },
        ],
      },
      {
        title: 'Staff notices',
        description: 'Reach teachers and office staff without another group chat.',
        status: 'Sent',
        rows: [
          { label: 'Staff meeting', value: 'Friday, 2 pm' },
          { label: 'Marks deadline', value: 'Monday' },
          { label: 'Seen by', value: '36 of 38' },
        ],
      },
      {
        title: 'Ready reports',
        description: 'Collection, attendance and results, ready to save or print.',
        status: 'Today',
        rows: [
          { label: 'Daily collection', value: 'Ready' },
          { label: 'Attendance', value: 'Ready' },
          { label: 'Class results', value: 'Ready' },
        ],
      },
    ],
  },
];
