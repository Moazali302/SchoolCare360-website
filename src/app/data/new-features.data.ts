import { NewFeature } from '../shared/models/home-sections.model';

export const NEW_FEATURES: NewFeature[] = [
  {
    name: 'Family accounts',
    icon: 'people',
    title: 'Brothers and sisters in one account',
    description:
      'The office sees what the whole family has to pay and records one payment for all the children.',
    points: [
      'Families suggested by the parent’s phone number',
      'One payment settles the oldest bills first',
      'One login for the parent, with a switch between children',
    ],
    plan: 'Advanced and Premium',
    image: {
      src: '/images/screens/families.webp',
      alt: 'Family account with two children, their open bills and the form to receive a payment',
    },
    service: 'families',
  },
  {
    name: 'Attendance by location',
    icon: 'attendance',
    title: 'Teachers check in from the campus',
    description:
      'The arrival time and the distance from the school are saved with every check-in, on the teacher’s own phone.',
    points: [
      'You set the campus area yourself',
      'From outside, a reason is needed and the admin decides',
      'Late minutes and a monthly report for each teacher',
    ],
    plan: 'Advanced and Premium',
    image: {
      src: '/images/services/substitutions.webp',
      alt: 'Teacher dashboard with a check-in at 07:38 am and the location verified on campus',
    },
    service: 'attendance',
  },
  {
    name: 'Certificates',
    icon: 'book',
    title: 'Leaving and character certificates',
    description:
      'Choose the student and the certificate is filled in from the record, with your school’s name and logo.',
    points: [
      'A number on every certificate',
      'Unpaid dues shown before a leaving certificate',
      'Kept in a list, to print again at any time',
    ],
    plan: 'Premium',
    image: {
      src: '/images/services/certificates.webp',
      alt: 'Numbered character certificate of a student, ready to print',
    },
    service: 'certificates',
  },
  {
    name: 'Admit and result cards',
    icon: 'printer',
    title: 'Cards for a whole class together',
    description:
      'Print or save as PDF. Nothing is typed again, because everything comes from the exam.',
    points: [
      'Admit cards with date sheet, room and seat',
      'Result cards with marks, grade and class position',
      'For one student or the whole class',
    ],
    plan: 'Premium',
    image: {
      src: '/images/screens/certificates.webp',
      alt: 'Result card with the marks and grade of each subject, ready to print for a class',
    },
    service: 'certificates',
  },
  {
    name: 'Exam seating',
    icon: 'classroom',
    title: 'A seating plan in one click',
    description: 'Classes are mixed in every room, and teachers are put on duty for each paper.',
    points: [
      'Classmates kept apart as long as there is room',
      'Room duties shown to each teacher',
      'A seat chart to print for every door',
    ],
    plan: 'Premium',
    image: {
      src: '/images/screens/exam-seating.webp',
      alt: 'Seat chart of an exam room with the name, class and roll number of every seat',
    },
    service: 'exam-seating',
  },
  {
    name: 'Substitutions',
    icon: 'calendar',
    title: 'Cover for a teacher on leave',
    description:
      'Approve the leave and a free teacher is found for each period, with the same subject first.',
    points: [
      'Extra periods shared fairly',
      'The substitute is notified and takes the register',
      'You can change any choice',
    ],
    plan: 'Premium',
    image: {
      src: '/images/screens/substitutions.webp',
      alt: 'Periods of two teachers on leave with their substitutes',
    },
    service: 'substitutions',
  },
  {
    name: 'Admission inquiries',
    icon: 'phone',
    title: 'Call back every parent who asked',
    description:
      'Each inquiry has a next date, so you see who to call today and who is waiting too long.',
    points: [
      'Every call and visit noted',
      'Late calls shown in red',
      'An inquiry turns into a student record',
    ],
    plan: 'Advanced and Premium',
    image: {
      src: '/images/screens/admissions.webp',
      alt: 'Admission inquiry opened beside the list, with parent, phone, class and follow-up form',
    },
    service: 'admissions',
  },
  {
    name: 'Board registration',
    icon: 'check',
    title: 'Classes 9 to 12, ready for the board',
    description:
      'See which number or photo is missing for each student, then download the class as one Excel file.',
    points: [
      'B-Form, CNIC, group and photo in one form',
      'Missing details named for each student',
      'One file for the whole class',
    ],
    plan: 'Premium',
    image: {
      src: '/images/screens/board-registration.webp',
      alt: 'Board registration of class 9 with complete students, missing details and the student form',
    },
    service: 'board-registration',
  },
];
