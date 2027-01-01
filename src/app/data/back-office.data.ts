import { OfficeArea } from '../shared/models/home-sections.model';

export const OFFICE_AREAS: OfficeArea[] = [
  {
    name: 'Admissions',
    icon: 'people',
    features: [
      {
        title: 'Inquiries and follow-ups',
        description: 'Every parent who asked about admission, and when to call them again.',
        status: '2 to call',
        rows: [
          { label: 'Hooria Saleem, 6-A', value: 'Call today' },
          { label: 'Abdullah Khan, 7-A', value: 'Call today' },
          { label: 'Musa Farooq, 8-A', value: 'Tomorrow' },
        ],
      },
      {
        title: 'Family accounts',
        description: 'Brothers and sisters under one parent, paid for together.',
        status: '2 children',
        rows: [
          { label: 'Ayaan, 6-A', value: 'Rs 6,800' },
          { label: 'Zoya, 5-B', value: 'Rs 6,200' },
          { label: 'Family has to pay', value: 'Rs 13,000' },
        ],
      },
      {
        title: 'Certificates',
        description: 'Leaving and character certificates, numbered and kept for later.',
        status: 'Issued',
        rows: [
          { label: 'Number', value: 'CC-0004' },
          { label: 'Student', value: 'Mahnoor, 8-A' },
          { label: 'Unpaid dues', value: 'None' },
        ],
      },
    ],
  },
  {
    name: 'Fees',
    icon: 'money',
    features: [
      {
        title: 'Extra charges and fines',
        description: 'Added for the school, a class or one student, and shown on the voucher.',
        status: 'December',
        rows: [
          { label: 'Exam fee, all classes', value: 'Rs 800' },
          { label: 'Trip, 7-A', value: 'Rs 1,500' },
          { label: 'Late fine, Hamza', value: 'Rs 200' },
        ],
      },
      {
        title: 'Part payments',
        description: 'Take what the family can pay today. The rest stays on the record.',
        status: 'Part paid',
        rows: [
          { label: 'Voucher', value: 'Rs 6,800' },
          { label: 'Received', value: 'Rs 4,000' },
          { label: 'Remaining', value: 'Rs 2,800' },
        ],
      },
      {
        title: 'Fee analytics',
        description: 'Six months of collection, class by class, with the largest pending fees.',
        status: 'This month',
        rows: [
          { label: 'Collected', value: 'Rs 1,108,000' },
          { label: 'Pending', value: 'Rs 711,000' },
          { label: 'Collection rate', value: '61%' },
        ],
      },
    ],
  },
  {
    name: 'Teachers',
    icon: 'classroom',
    features: [
      {
        title: 'Check-in by location',
        description: 'Time and distance from campus are saved. Outside check-ins wait for review.',
        status: 'Today',
        rows: [
          { label: 'Ms. Rabia', value: '7:38 am' },
          { label: 'Mr. Kamran', value: '7:39 am' },
          { label: 'Mr. Tahir', value: '8:12 am, late' },
        ],
      },
      {
        title: 'Substitutions',
        description: 'Periods of an absent teacher go to a free colleague, same subject first.',
        status: 'Covered',
        rows: [
          { label: '9:20, 8-B Science', value: 'Ms. Mehwish' },
          { label: '10:20, 6-A Science', value: 'Mr. Bilal' },
          { label: '11:40, 10-A Science', value: 'Ms. Mehwish' },
        ],
      },
      {
        title: 'Monthly attendance report',
        description: 'Present, late, leave and absent days of every teacher, ready to download.',
        status: 'CSV',
        rows: [
          { label: 'Ms. Rabia', value: '24 present' },
          { label: 'Mr. Kamran', value: '23 present, 1 leave' },
          { label: 'Mr. Tahir', value: '22 present, 2 late' },
        ],
      },
    ],
  },
  {
    name: 'Exams',
    icon: 'star',
    features: [
      {
        title: 'Seating plan',
        description: 'Classes are mixed in each room, so neighbours write different papers.',
        status: '312 seated',
        rows: [
          { label: 'Main Hall', value: '80 of 80' },
          { label: 'Library Hall', value: '56 of 56' },
          { label: 'Room 1', value: '36 of 36' },
        ],
      },
      {
        title: 'Room duties',
        description: 'Teachers are placed in rooms by the system and see it under My Duties.',
        status: '11 Jan, 9:00',
        rows: [
          { label: 'Main Hall', value: 'Ms. Sana' },
          { label: 'Library Hall', value: 'Mr. Kamran' },
          { label: 'Room 1', value: 'Mr. Bilal' },
        ],
      },
      {
        title: 'Board registration',
        description: 'Missing details and photos of classes 9 to 12, then one Excel file.',
        status: 'Class 9-A',
        rows: [
          { label: 'Complete', value: '21 of 26' },
          { label: 'Photo missing', value: '5' },
          { label: 'Father’s CNIC missing', value: '4' },
        ],
      },
    ],
  },
];
