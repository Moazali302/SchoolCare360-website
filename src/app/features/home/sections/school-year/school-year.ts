import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { SCHOOL_YEAR } from '../../../../data/school-year.data';
import { Autoplay } from '../../../../shared/directives/autoplay';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { prefersReducedMotion } from '../../../../shared/utils/motion';
import { buildRoad } from './road';

const DECEMBER = 8;
const DEFAULT_ROAD_WIDTH = 1200;
const TRAVEL_MS = 900;

function easeInOut(progress: number): number {
  return progress < 0.5 ? 2 * progress ** 2 : 1 - 2 * (1 - progress) ** 2;
}

/** A road through the year with a marker that travels to the chosen month. */
@Component({
  selector: 'app-school-year',
  imports: [Autoplay, SectionHeading],
  templateUrl: './school-year.html',
  styleUrl: './school-year.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolYear {
  private readonly scroller = viewChild.required<ElementRef<HTMLElement>>('scroller');
  private readonly track = viewChild.required<ElementRef<HTMLElement>>('track');
  private readonly width = signal(DEFAULT_ROAD_WIDTH);
  private frameId = 0;

  protected readonly months = SCHOOL_YEAR;
  protected readonly activeIndex = signal(DECEMBER);
  protected readonly active = computed(() => this.months[this.activeIndex()]);
  protected readonly takenOver = signal(false);

  protected readonly road = computed(() => buildRoad(this.width(), this.months.length));
  /** Position along the road, counted in months. 2.5 is halfway between the third and fourth. */
  private readonly position = signal(DECEMBER);
  protected readonly travelled = computed(() => {
    const { stops } = this.road();
    const from = Math.floor(this.position());
    const to = Math.min(from + 1, stops.length - 1);
    const share = this.position() - from;
    return stops[from].length + (stops[to].length - stops[from].length) * share;
  });
  protected readonly markerTransform = computed(() => {
    const { x, y } = this.road().pointAt(this.travelled());
    return `translate(${x}px, ${y}px)`;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof ResizeObserver === 'undefined') {
        return;
      }
      const observer = new ResizeObserver(([entry]) => {
        this.width.set(entry.contentRect.width || DEFAULT_ROAD_WIDTH);
        this.centerActiveMonth('auto');
      });
      observer.observe(this.track().nativeElement);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        cancelAnimationFrame(this.frameId);
      });
    });
  }

  protected pick(index: number): void {
    this.takenOver.set(true);
    this.goTo(index);
  }

  protected showNext(): void {
    this.goTo((this.activeIndex() + 1) % this.months.length);
  }

  private goTo(index: number): void {
    this.activeIndex.set(index);
    this.centerActiveMonth('smooth');
    cancelAnimationFrame(this.frameId);

    if (prefersReducedMotion()) {
      this.position.set(index);
      return;
    }

    const from = this.position();
    const startTime = performance.now();
    const step = (now: number): void => {
      const progress = Math.min(1, Math.max(0, (now - startTime) / TRAVEL_MS));
      this.position.set(from + (index - from) * easeInOut(progress));
      if (progress < 1) {
        this.frameId = requestAnimationFrame(step);
      }
    };
    this.frameId = requestAnimationFrame(step);
  }

  /** On small screens the road scrolls sideways, so keep the chosen month in the middle. */
  private centerActiveMonth(behavior: ScrollBehavior): void {
    const scroller = this.scroller().nativeElement;
    const { x } = this.road().stops[this.activeIndex()];
    scroller.scrollTo({
      left: x - scroller.clientWidth / 2,
      behavior: prefersReducedMotion() ? 'auto' : behavior,
    });
  }
}
