import { AccessRow } from '../shared/models/home-sections.model';

/** Levels follow the order of ACCESS_ROLES. */
export const ACCESS_ROWS: AccessRow[] = [
  { area: 'Attendance', levels: ['Full', 'Own', 'Own', 'Own'] },
  { area: 'Fees', levels: ['Full', 'None', 'Own', 'Own'] },
  { area: 'Results', levels: ['Full', 'Own', 'Own', 'Own'] },
  { area: 'Schedules', levels: ['Full', 'View', 'View', 'View'] },
  { area: 'Complaints', levels: ['Full', 'Own', 'Own', 'Own'] },
  { area: 'Staff records', levels: ['Full', 'Own', 'None', 'None'] },
  { area: 'Settings', levels: ['Full', 'None', 'None', 'None'] },
];

export const ACCESS_ROLES = ['Admin', 'Teacher', 'Parent', 'Student'];

export const SAFETY_POINTS = [
  {
    title: 'One-time codes',
    description:
      'Sign-in can be confirmed with a code sent to the user, so a shared password is not enough.',
  },
  {
    title: 'Schools stay separate',
    description:
      'Every school works in its own space. Staff at one can never open another’s records.',
  },
  {
    title: 'Logins you can end',
    description:
      'When someone leaves, the admin switches off their account and their access stops.',
  },
];
