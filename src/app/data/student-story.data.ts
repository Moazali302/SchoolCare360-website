import { StoryChapter } from '../shared/models/home-sections.model';

export const STUDENT_STORY: StoryChapter[] = [
  {
    title: 'A seat is requested',
    description:
      'His mother visits the school and the office saves her inquiry with a date to call back. When she says yes, the inquiry becomes a student record and a welcome email opens the portal.',
    points: [
      'Every call and visit kept with its date',
      'Joined with his sister in one family account',
    ],
    tone: 'navy',
    tiltDeg: -3,
    screen: {
      subtitle: 'Admission',
      title: 'Ayaan Malik',
      blocks: [
        {
          kind: 'row',
          title: 'Inquiry',
          detail: 'Visited the school',
          tag: { text: 'Admitted', tone: 'success' },
        },
        { kind: 'row', title: 'Class', detail: '6-A, roll number 12' },
        { kind: 'row', title: 'Monthly fee', detail: 'Rs 6,000 after discount' },
        {
          kind: 'row',
          title: 'Portal login',
          detail: 'Sent by email',
          tag: { text: 'Ready', tone: 'success' },
        },
      ],
    },
    callouts: {
      top: { who: 'Office', what: 'Student admitted' },
      bottom: { who: 'Student list', what: '1 added to 6-A' },
    },
  },
  {
    title: 'His first day is already planned',
    description:
      'Before the first bell, his timetable is in the portal. He knows which books to pack, and his mother knows who teaches each subject.',
    points: [
      'Each class and teacher gets their own view',
      'Everyone concerned is told of a change',
    ],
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
      'There is no need to write a note or wait on a call. His mother asks for leave in the portal, and his class teacher answers it there.',
    points: ['The answer arrives as a notification', 'Both sides keep a record'],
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
      bottom: { who: 'Family', what: 'Answer received' },
    },
  },
  {
    title: 'The mid-term marks arrive',
    description:
      'Each teacher enters marks for their own subject. The office approves each paper, and families see the marks, the grade and the class average.',
    points: ['Result cards ready to print', 'Each subject beside the class average'],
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
      bottom: { who: 'Office', what: 'Results approved' },
    },
  },
  {
    title: 'December’s fee takes a minute',
    description:
      'The voucher already includes his discount and the exam fee. The family pays the school, the office records it, and the portal shows the voucher as paid.',
    points: ['Cash, bank transfer, JazzCash or EasyPaisa', 'One payment can cover both children'],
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
          title: 'Remaining',
          detail: 'Nothing left to pay',
          tag: { text: 'Paid', tone: 'success' },
        },
      ],
    },
    callouts: {
      top: { who: 'Office', what: 'Rs 6,800 received' },
      bottom: { who: 'Family', what: 'Payment notified' },
    },
  },
  {
    title: 'In March, the year is on record',
    description:
      'The final result is out. Attendance, marks, remarks and payments of the whole year are in one place, and the office prints his result card in the school’s name.',
    points: ['Grade and class position worked out', 'Certificates printed from the same record'],
    tone: 'royal',
    tiltDeg: 0,
    screen: {
      subtitle: 'Final result',
      title: 'Passed',
      blocks: [
        { kind: 'amount', label: 'Overall', amount: '86%' },
        {
          kind: 'row',
          title: 'Class position',
          detail: '4th of 32 students',
          tag: { text: 'Grade A', tone: 'success' },
        },
        { kind: 'row', title: 'Attendance', detail: '95% over the year' },
        {
          kind: 'row',
          title: 'Result card',
          detail: 'PDF with the school’s name',
          tag: { text: 'Ready', tone: 'success' },
        },
      ],
    },
    callouts: {
      top: { who: 'Office', what: 'Result cards printed' },
      bottom: { who: 'Records', what: 'Full year kept' },
    },
  },
];
