import { PrintedPaper } from '../shared/models/home-sections.model';

/** Ordered from the back of the fan to the front. */
export const PRINTED_PAPERS: PrintedPaper[] = [
  {
    title: 'Fee voucher',
    offset: '-58%',
    tilt: '-9deg',
    rows: [
      { label: 'Class', value: '6-A' },
      { label: 'Month', value: 'Dec' },
      { label: 'Due', value: '10 Dec' },
      { label: 'Total', value: '6,800' },
    ],
  },
  {
    title: 'Admit card',
    offset: '58%',
    tilt: '9deg',
    rows: [
      { label: 'Name', value: 'Zoya' },
      { label: 'Class', value: '5-B' },
      { label: 'Room', value: 'Main Hall' },
      { label: 'Seat', value: '14' },
    ],
  },
  {
    title: 'Result card',
    offset: '0%',
    tilt: '0deg',
    rows: [
      { label: 'English', value: '84' },
      { label: 'Urdu', value: '78' },
      { label: 'Math', value: '91' },
      { label: 'Science', value: '87' },
      { label: 'Percentage', value: '85%' },
    ],
  },
];
