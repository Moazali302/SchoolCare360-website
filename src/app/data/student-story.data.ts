import { StoryChapter } from '../shared/models/home-sections.model';

export const STUDENT_STORY: StoryChapter[] = [
  {
    title: 'A seat is requested',
    description:
      'His mother fills in the admission form at home. The office reads it, checks the papers and approves it. Nobody types his details a second time.',
    points: ['Guardian and sibling details kept together', 'Class and section given on approval'],
    tone: 'navy',
    tiltDeg: -3,
    screen: {
      subtitle: 'Admission',
      title: 'Ayaan Malik',
      blocks: [
        { kind: 'row', title: 'Class applied for', detail: 'Class 6' },
        {
          kind: 'row',
          title: 'Birth certificate',
          detail: 'Uploaded',
          tag: { text: 'Received', tone: 'success' },
        },
        {
          kind: 'row',
          title: 'Last result card',
          detail: 'Uploaded',
          tag: { text: 'Received', tone: 'success' },
        },
        {
          kind: 'row',
          title: 'Application',
          detail: 'Section 6-A',
          tag: { text: 'Approved', tone: 'success' },
        },
      ],
    },
    callouts: {
      top: { who: 'Office', what: 'Form approved' },
      bottom: { who: 'Student list', what: '1 added to 6-A' },
    },
  },
  {
    title: 'His first day is already planned',
    description:
      'Before the first bell, his timetable is on the phone. He knows which books to pack, and his mother knows who teaches each subject.',
    points: ['Each class and teacher gets their own view', 'A change shows on every phone'],
    tone: 'gold',
    tiltDeg: 2,
    screen: {
      subtitle: 'Class 6-A',
      title: 'Monday',
      blocks: [
        { kind: 'row', title: 'Mathematics', detail: '8:00, Ms. Rabia' },
        {
          kind: 'row',
          title: 'Science',
          detail: '8:45, Mr. Kamran',
          tag: { text: 'Next', tone: 'warning' },
        },
        { kind: 'row', title: 'Urdu', detail: '9:30, Ms. Sana' },
        { kind: 'row', title: 'English', detail: '10:45, Mr. Bilal' },
        { kind: 'row', title: 'Islamiat', detail: '11:30, Mr. Tahir' },
      ],
    },
    callouts: {
      top: { who: 'Admin', what: 'Timetable published' },
      bottom: { who: 'Ms. Rabia', what: 'First period, 6-A' },
    },
  },
  {
    title: 'One morning he has a fever',
    description:
      'There is no need to write a note or wait on a call. His mother asks for leave from her phone, and his teacher answers before the first bell.',
    points: ['Leave shows in the register by itself', 'Both sides keep a record'],
    tone: 'royal',
    tiltDeg: -2,
    screen: {
      subtitle: 'Leave request',
      title: 'One day off',
      blocks: [
        { kind: 'row', title: 'Reason', detail: 'Fever' },
        { kind: 'row', title: 'Date', detail: 'Wednesday, 14 October' },
        {
          kind: 'row',
          title: 'Sent to teacher',
          detail: '7:20 am',
          tag: { text: 'Sent', tone: 'success' },
        },
        {
          kind: 'row',
          title: 'Ms. Rabia replied',
          detail: 'Get well soon, Ayaan.',
          tag: { text: 'Approved', tone: 'success' },
        },
      ],
    },
    callouts: {
      top: { who: 'Teacher', what: 'Leave approved' },
      bottom: { who: 'Register', what: 'Marked on leave' },
    },
  },
  {
    title: 'The mid-term marks arrive',
    description:
      'Each teacher enters marks for their own subject. The totals and the class average are ready with the last entry, and the principal decides when families see them.',
    points: ['Result cards ready to print', 'Weak subjects easy to spot'],
    tone: 'navy',
    tiltDeg: 3,
    screen: {
      subtitle: 'Mid-term',
      title: 'Results',
      blocks: [
        { kind: 'amount', label: 'Average', amount: '85%' },
        {
          kind: 'subjects',
          subjects: [
            { name: 'English', score: 84 },
            { name: 'Urdu', score: 78 },
            { name: 'Mathematics', score: 91 },
            { name: 'Science', score: 87 },
          ],
        },
      ],
    },
    callouts: {
      top: { who: 'Teachers', what: 'All marks entered' },
      bottom: { who: 'Principal', what: 'Results released' },
    },
  },
  {
    title: 'December’s fee takes a minute',
    description:
      'The voucher already includes his sister’s discount. The family pays from a mobile wallet or at the counter, and the receipt stays in their account.',
    points: ['JazzCash, EasyPaisa or cash', 'Dues list updated on payment'],
    tone: 'gold',
    tiltDeg: -2,
    screen: {
      subtitle: 'Fee voucher',
      title: 'December',
      blocks: [
        { kind: 'success' },
        { kind: 'amount', label: 'Paid', amount: 'Rs 6,800', centered: true },
        { kind: 'row', title: 'Method', detail: 'JazzCash' },
        {
          kind: 'row',
          title: 'Receipt',
          detail: 'Saved to your account',
          tag: { text: 'Ready', tone: 'success' },
        },
      ],
    },
    callouts: {
      top: { who: 'Accounts', what: 'Rs 6,800 received' },
      bottom: { who: 'Dues list', what: '1 family cleared' },
    },
  },
  {
    title: 'And in March, he moves up',
    description:
      'The office promotes the whole class in one go. His attendance, results and receipts go with him, so Class 7 starts with his full history in place.',
    points: ['Whole class promoted together', 'Any unpaid balance carried over'],
    tone: 'royal',
    tiltDeg: 0,
    screen: {
      subtitle: 'Final result',
      title: 'Promoted',
      blocks: [
        { kind: 'promotion', from: '6', to: '7' },
        {
          kind: 'row',
          title: 'Ayaan Malik',
          detail: 'Final average 86%',
          tag: { text: 'Passed', tone: 'success' },
        },
        { kind: 'row', title: 'New class', detail: 'Class 7-A, from April' },
        {
          kind: 'row',
          title: 'Next fee',
          detail: 'Shown in April',
          tag: { text: 'Upcoming', tone: 'warning' },
        },
      ],
    },
    callouts: {
      top: { who: 'Office', what: 'Class 6-A promoted' },
      bottom: { who: 'Records', what: 'History kept' },
    },
  },
];
