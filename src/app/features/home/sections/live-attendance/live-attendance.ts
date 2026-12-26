import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  CLASS_SIZE,
  DEMO_MARKS,
  EARLIER_MESSAGES,
  FIRST_ABSENT_INDEX,
  SAMPLE_STUDENTS,
} from '../../../../data/live-attendance.data';
import { Autoplay } from '../../../../shared/directives/autoplay';
import { Phone } from '../../../../shared/ui/phone/phone';
import { PhoneHeader } from '../../../../shared/ui/phone/phone-header';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { injectTimeline } from '../../../../shared/utils/motion';

interface Student {
  name: string;
  absent: boolean;
  messages: string[];
}

interface FamilyPhone {
  owner: string;
  messages: string[];
  typing: boolean;
}

const RING_LENGTH = 326.7;

function describeMark({ name, absent }: Student): string {
  return absent
    ? `${name} was marked absent this morning. Please reply if this is a mistake.`
    : `Correction: ${name} is now marked present.`;
}

function openPhone({ name, messages }: Student, typing: boolean): FamilyPhone {
  const received = typing ? messages.slice(0, -1) : messages;
  return { owner: `${name.split(' ')[0]}’s family`, messages: received.slice(-2), typing };
}

/** A mark travels from the teacher's register to the office, then to the family's phone. */
@Component({
  selector: 'app-live-attendance',
  imports: [Autoplay, Phone, PhoneHeader, SectionHeading],
  templateUrl: './live-attendance.html',
  styleUrl: './live-attendance.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LiveAttendance {
  private readonly timeline = injectTimeline();
  private demoStep = 0;

  protected readonly classSize = CLASS_SIZE;
  protected readonly ringLength = RING_LENGTH;
  protected readonly earlierMessages = EARLIER_MESSAGES;

  protected readonly students = signal<Student[]>(
    SAMPLE_STUDENTS.map((name, index) => {
      const student: Student = { name, absent: index === FIRST_ABSENT_INDEX, messages: [] };
      return student.absent ? { ...student, messages: [describeMark(student)] } : student;
    }),
  );
  protected readonly lastMark = signal<{ index: number; absent: boolean } | null>(null);
  protected readonly takenOver = signal(false);

  /** What the office screen shows. It follows the register after a short delay. */
  protected readonly officeStudents = signal(this.students());
  protected readonly log = signal([{ id: 0, student: this.students()[FIRST_ABSENT_INDEX] }]);
  protected readonly visibleLog = signal(this.log());
  protected readonly phone = signal(openPhone(this.students()[FIRST_ABSENT_INDEX], false));

  /** Counters: each new value replays the dot on that wire. */
  protected readonly sentToOffice = signal(0);
  protected readonly sentToFamily = signal(0);

  protected readonly presentCount = computed(
    () => CLASS_SIZE - this.officeStudents().filter((student) => student.absent).length,
  );
  protected readonly ringOffset = computed(
    () => RING_LENGTH * (1 - this.presentCount() / CLASS_SIZE),
  );
  protected readonly seats = computed(() =>
    Array.from({ length: CLASS_SIZE }, (_, index) => !!this.officeStudents()[index]?.absent),
  );

  protected markByHand(index: number, absent: boolean): void {
    this.takenOver.set(true);
    this.mark(index, absent);
  }

  protected replay(): void {
    this.playNext();
    this.takenOver.set(false);
  }

  protected playNext(): void {
    const { index, absent } = DEMO_MARKS[this.demoStep++ % DEMO_MARKS.length];
    this.mark(index, absent);
  }

  private mark(index: number, absent: boolean): void {
    const current = this.students()[index];
    if (current.absent === absent) {
      return;
    }

    const marked: Student = { ...current, absent };
    marked.messages = [...current.messages, describeMark(marked)];

    this.timeline.clear();
    this.students.update((students) => students.map((s, i) => (i === index ? marked : s)));
    this.log.update((log) => [{ id: log[0].id + 1, student: marked }, ...log].slice(0, 2));
    this.lastMark.set({ index, absent });
    this.sentToOffice.update((count) => count + 1);

    this.timeline.after(600, () => {
      this.officeStudents.set(this.students());
      this.visibleLog.set(this.log());
      this.sentToFamily.update((count) => count + 1);
    });
    this.timeline.after(1200, () => this.phone.set(openPhone(marked, true)));
    this.timeline.after(2100, () => this.phone.set(openPhone(marked, false)));
  }
}
