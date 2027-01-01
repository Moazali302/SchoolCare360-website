import { LinkGroup, NavMenu } from '../shared/models/nav.model';

export const NAV_MENUS: NavMenu[] = [
  {
    label: 'Features',
    groups: [
      {
        title: 'In the classroom',
        links: [
          {
            label: 'Attendance',
            description: 'A register for every period',
            icon: 'attendance',
            fragment: 'attendance',
          },
          {
            label: 'Exams and results',
            description: 'From date sheet to result',
            icon: 'star',
            fragment: 'modules',
          },
          {
            label: 'Timetables',
            description: 'One plan for every class',
            icon: 'clock',
            fragment: 'modules',
          },
          {
            label: 'Substitutions',
            description: 'Cover for absent teachers',
            icon: 'people',
            fragment: 'list',
            area: 2,
          },
        ],
      },
      {
        title: 'In the office',
        links: [
          {
            label: 'Fees and vouchers',
            description: 'Issued, paid and followed up',
            icon: 'voucher',
            fragment: 'fees',
          },
          {
            label: 'Admissions and families',
            description: 'Inquiries and family accounts',
            icon: 'staff',
            fragment: 'list',
            area: 0,
          },
          {
            label: 'Certificates and cards',
            description: 'Filled in and ready to print',
            icon: 'printer',
            fragment: 'print',
          },
          {
            label: 'Exam seating',
            description: 'Rooms, seats and duties',
            icon: 'classroom',
            fragment: 'list',
            area: 3,
          },
        ],
      },
      {
        title: 'Between school and home',
        links: [
          {
            label: 'Notifications',
            description: 'Under the bell in each portal',
            icon: 'megaphone',
            fragment: 'modules',
          },
          {
            label: 'Leave requests',
            description: 'Asked and answered online',
            icon: 'calendar',
            fragment: 'modules',
          },
          {
            label: 'Complaints',
            description: 'Followed until resolved',
            icon: 'alert',
            fragment: 'modules',
          },
        ],
      },
    ],
    highlight: {
      label: 'See how it works',
      description: 'Five everyday jobs, step by step',
      cta: 'Follow a job',
      fragment: 'flow',
    },
  },
  {
    label: 'Who it’s for',
    links: [
      {
        label: 'Owners and principals',
        description: 'The whole school at a glance',
        fragment: 'roles',
        role: 0,
      },
      {
        label: 'School office',
        description: 'Less writing at the counter',
        fragment: 'roles',
        role: 1,
      },
      { label: 'Teachers', description: 'Less copying, more teaching', fragment: 'roles', role: 2 },
      { label: 'Parents', description: 'Every child in one place', fragment: 'roles', role: 3 },
    ],
  },
  {
    label: 'Explore',
    links: [
      {
        label: 'A student’s year',
        description: 'From admission to the final result',
        fragment: 'mobile',
      },
      { label: 'New features', description: 'The latest additions', fragment: 'new' },
      { label: 'Benefits', description: 'What your school gains', fragment: 'benefits' },
      { label: 'The school year', description: 'What happens month by month', fragment: 'year' },
      { label: 'Access and safety', description: 'Who sees what', fragment: 'access' },
      { label: 'Reviews', description: 'Read one or write your own', fragment: 'reviews' },
      { label: 'FAQ', description: 'Straight answers', fragment: 'faq' },
    ],
  },
  { label: 'Pricing', fragment: 'pricing' },
  { label: 'Contact', path: '/contact-us' },
];

export const FOOTER_GROUPS: LinkGroup[] = [
  {
    title: 'Services',
    links: [
      { label: 'Attendance', path: '/services/attendance' },
      { label: 'Fee management', path: '/services/fees' },
      { label: 'Exams and results', path: '/services/exams' },
      { label: 'Timetables', path: '/services/timetable' },
      { label: 'Parent portal', path: '/services/communication' },
      { label: 'Admissions', path: '/services/admissions' },
      { label: 'Exam seating', path: '/services/exam-seating' },
      { label: 'Certificates', path: '/services/certificates' },
      { label: 'All services', path: '/services' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Who it’s for', fragment: 'roles' },
      { label: 'A student’s year', fragment: 'mobile' },
      { label: 'How it works', fragment: 'flow' },
      { label: 'Benefits', fragment: 'benefits' },
      { label: 'New features', fragment: 'new' },
      { label: 'Access and safety', fragment: 'access' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Pricing', fragment: 'pricing' },
      { label: 'Reviews', fragment: 'reviews' },
      { label: 'FAQ', fragment: 'faq' },
      { label: 'Contact us', path: '/contact-us' },
    ],
  },
];

export const LOGIN_OPTIONS = [
  { label: 'School admin', description: 'Office staff and principals' },
  { label: 'Teacher', description: 'Attendance, marks and duties' },
  { label: 'Parent or student', description: 'Fees, results and notices' },
];
