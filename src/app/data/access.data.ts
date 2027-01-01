import { AccessRow } from '../shared/models/home-sections.model';

/** Levels follow the order of ACCESS_ROLES. */
export const ACCESS_ROWS: AccessRow[] = [
  { area: 'Student records', levels: ['Full', 'Own', 'Own'] },
  { area: 'Attendance', levels: ['Full', 'Own', 'Own'] },
  { area: 'Fees', levels: ['Full', 'None', 'Own'] },
  { area: 'Exams and results', levels: ['Full', 'Own', 'Own'] },
  { area: 'Timetable', levels: ['Full', 'Own', 'Own'] },
  { area: 'Leaves and complaints', levels: ['Full', 'Own', 'Own'] },
  { area: 'School settings', levels: ['Full', 'None', 'None'] },
];

export const ACCESS_ROLES = ['Admin', 'Teacher', 'Parent or student'];

export const SAFETY_POINTS = [
  {
    title: 'A code at every sign-in',
    description:
      'Signing in takes the password and a one-time code sent by email, so a shared password alone is not enough.',
  },
  {
    title: 'Schools stay separate',
    description:
      'Every school works in its own space. Staff at one can never open another’s records.',
  },
  {
    title: 'Other devices signed out',
    description:
      'Changing a password ends the sessions on every other device that was still signed in.',
  },
];
