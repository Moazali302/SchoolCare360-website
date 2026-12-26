import { IconName } from '../ui/icon/icons';

/** A label and its value, shown as one line of a card. */
export interface LabelValue {
  label: string;
  value: string;
}

export interface RolePanel {
  name: string;
  summary: string;
  points: string[];
  figures: LabelValue[];
}

export interface StatusTag {
  text: string;
  tone: 'success' | 'warning';
}

/** The pieces a phone screen in the student story can be built from. */
export type StoryBlock =
  | { kind: 'row'; title: string; detail: string; tag?: StatusTag }
  | { kind: 'amount'; label: string; amount: string; centered?: boolean }
  | { kind: 'subjects'; subjects: { name: string; score: number }[] }
  | { kind: 'promotion'; from: string; to: string }
  | { kind: 'success' };

export interface StoryCallout {
  who: string;
  what: string;
}

export interface StoryChapter {
  title: string;
  description: string;
  points: string[];
  tone: 'navy' | 'gold' | 'royal';
  tiltDeg: number;
  screen: { subtitle: string; title: string; blocks: StoryBlock[] };
  callouts: { top: StoryCallout; bottom: StoryCallout };
}

/** A school module and the line it fills in on the student record. */
export interface ModuleLink {
  title: string;
  description: string;
  icon: IconName;
  fragment: string;
  area?: number;
  record: LabelValue;
}

export interface FeeMonth {
  name: string;
  collected: number;
  pending: number;
  overdue: number;
}

export interface AssistantAnswer {
  question: string;
  answer: string;
}

export interface OfficeFeature {
  title: string;
  description: string;
  status: string;
  rows: LabelValue[];
}

export interface OfficeArea {
  name: string;
  icon: IconName;
  features: OfficeFeature[];
}

export interface SchoolMonth {
  short: string;
  title: string;
  tasks: { task: string; owner: string }[];
}

export interface JobComparison {
  job: string;
  manual: string[];
  withApp: string[];
}

export interface PrintedPaper {
  title: string;
  offset: string;
  tilt: string;
  portrait?: boolean;
  rows: LabelValue[];
}

export type AccessLevel = 'Full' | 'Own' | 'View' | 'None';

export interface AccessRow {
  area: string;
  levels: AccessLevel[];
}

export interface Review {
  rating: number;
  text: string;
  author: string;
}
