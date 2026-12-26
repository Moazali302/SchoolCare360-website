import { AssistantAnswer } from '../shared/models/home-sections.model';

export const ASSISTANT_ANSWERS: AssistantAnswer[] = [
  {
    question: 'Is mahine kitni fee jama hui?',
    answer:
      'December mein Rs 1,728,000 jama hue, yani 72%. Rs 360,000 pending aur Rs 312,000 overdue hain.',
  },
  {
    question: 'How many teachers are on leave today?',
    answer: '2 of 38 teachers are on leave. The other 36 are present.',
  },
  {
    question: 'Which complaint should I look at first?',
    answer:
      '“Results page not loading”, from a student in 6-A. It is the only high-priority one of 4 open complaints.',
  },
  {
    question: 'Aaj students ki attendance kya hai?',
    answer: 'Aaj 842 students mein se 94% present hain.',
  },
];
