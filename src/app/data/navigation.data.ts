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
            description: 'One tap for each student',
            icon: 'attendance',
            fragment: 'attendance',
          },
          {
            label: 'Exams and results',
            description: 'From marks to result card',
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
            label: 'Homework diary',
            description: 'Posted in class, read at home',
            icon: 'book',
            fragment: 'list',
            area: 1,
          },
        ],
      },
      {
        title: 'In the office',
        links: [
          {
            label: 'Fees and vouchers',
            description: 'Wallet or counter, same receipt',
            icon: 'voucher',
            fragment: 'fees',
          },
          {
            label: 'Payroll and accounts',
            description: 'Salaries beside the income',
            icon: 'staff',
            fragment: 'list',
            area: 0,
          },
          {
            label: 'Print room',
            description: 'Vouchers, results, ID cards',
            icon: 'printer',
            fragment: 'print',
          },
          {
            label: 'Complaints',
            description: 'Tracked until resolved',
            icon: 'alert',
            fragment: 'modules',
          },
        ],
      },
      {
        title: 'Between school and home',
        links: [
          {
            label: 'Notices',
            description: 'WhatsApp and email',
            icon: 'megaphone',
            fragment: 'list',
            area: 3,
          },
          {
            label: 'Leave requests',
            description: 'Asked and answered online',
            icon: 'calendar',
            fragment: 'modules',
          },
          {
            label: 'Assistant',
            description: 'Questions in plain words',
            icon: 'chat',
            fragment: 'assistant',
          },
        ],
      },
    ],
    highlight: {
      label: 'See how it all connects',
      description: 'Eight modules around one student record',
      cta: 'View the overview',
      fragment: 'features',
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
        label: 'Accounts office',
        description: 'Collections without the queue',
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
        description: 'With a preview of the coming app',
        fragment: 'mobile',
      },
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
      { label: 'Student performance', path: '/services/performance' },
      { label: 'Parent communication', path: '/services/communication' },
      { label: 'Leave requests', path: '/services/leave' },
      { label: 'Complaints', path: '/services/complaints' },
      { label: 'All services', path: '/services' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Who it’s for', fragment: 'roles' },
      { label: 'A student’s year', fragment: 'mobile' },
      { label: 'School year', fragment: 'year' },
      { label: 'Compare', fragment: 'compare' },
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
  { label: 'School admin', description: 'Office, accounts and principals' },
  { label: 'Teacher', description: 'Attendance, marks and homework' },
  { label: 'Parent or student', description: 'Fees, results and notices' },
];
