import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { STUDENT_STORY } from '../../../../data/student-story.data';
import { Phone } from '../../../../shared/ui/phone/phone';
import { PhoneHeader } from '../../../../shared/ui/phone/phone-header';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { onScrollFrame } from '../../../../shared/utils/motion';

const MOBILE_MAX_WIDTH_PX = 860;

/** A pinned phone whose screen changes with the chapter being read. */
@Component({
  selector: 'app-student-story',
  imports: [Phone, PhoneHeader, SectionHeading],
  templateUrl: './student-story.html',
  styleUrl: './student-story.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentStory {
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');
  private readonly items = viewChildren<ElementRef<HTMLElement>>('item');

  protected readonly chapters = STUDENT_STORY;
  protected readonly activeIndex = signal(0);
  protected readonly active = computed(() => this.chapters[this.activeIndex()]);
  protected readonly progress = signal(0);

  constructor() {
    onScrollFrame(() => this.followScroll());
  }

  /** The active chapter is the last one whose top has passed the reading line. */
  private followScroll(): void {
    const isMobile = window.innerWidth <= MOBILE_MAX_WIDTH_PX;
    const readingLine = window.innerHeight * (isMobile ? 0.8 : 0.6);
    const tops = this.items().map((item) => item.nativeElement.getBoundingClientRect().top);
    const list = this.list().nativeElement.getBoundingClientRect();

    this.activeIndex.set(Math.max(0, tops.filter((top) => top < readingLine).length - 1));
    if (list.height) {
      this.progress.set(Math.min(1, Math.max(0, (readingLine - list.top) / list.height)));
    }
  }
}
