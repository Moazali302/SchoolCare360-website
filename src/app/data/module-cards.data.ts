/** Sample content for the small animated previews on the module cards. */
const marks = [
  { name: 'Ayaan', scores: [84, 91, 86] },
  { name: 'Fatima', scores: [90, 88, 92] },
  { name: 'Hamza', scores: [72, 79, 74] },
];

export const GRADEBOOK = {
  subjects: ['Eng', 'Math', 'Sci'],
  rows: marks.map(({ name, scores }) => ({
    name,
    scores,
    average: Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length),
  })),
};

export const TIMETABLE = {
  days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  highlight: 'Math',
  lessons: [
    ...['Math', 'Urdu', 'Math', 'Sci', 'Eng'],
    ...['Eng', 'Math', 'Isl', 'Urdu', 'Math'],
    ...['Sci', 'Eng', 'Urdu', 'Math', 'Isl'],
  ],
};

export const SEARCH_RESULTS = {
  query: 'Fatima',
  students: [
    { label: 'Fatima Javed', value: '6-A' },
    { label: 'Fatima Noor', value: '3-B' },
    { label: 'Fatima Tariq', value: '9-A' },
  ],
};

export const LEAVE_REQUESTS = ['Ms. Rabia, 2 days', 'Hamza Sheikh, 1 day', 'Mr. Kamran, 1 day'];

export const AUDIENCES = ['Everyone', 'Parents', 'Students', 'Teachers'];

export const NOTICES: { text: string; time: string; highlight?: boolean }[] = [
  { text: 'Absent on 14 December', time: '8:06 am', highlight: true },
  { text: 'Fee voucher for December 2026', time: '9:00 am' },
  { text: 'Fee payment received, Rs 6,800', time: '11:32 am' },
  { text: 'Mid-term results are out', time: '2:10 pm' },
  { text: 'Fee for December is due in 3 days', time: '9:00 am', highlight: true },
  { text: 'You take 7-B for a colleague today', time: '6:30 am' },
];
