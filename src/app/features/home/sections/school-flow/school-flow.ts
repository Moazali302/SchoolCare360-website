import { ChangeDetectionStrategy, Component, computed, linkedSignal, signal } from '@angular/core';
import { SCHOOL_FLOWS } from '../../../../data/school-flows.data';
import { Autoplay } from '../../../../shared/directives/autoplay';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

/** Walks through the steps of one job, then moves on to the next job. */
@Component({
  selector: 'app-school-flow',
  imports: [Autoplay, Icon, SectionHeading],
  templateUrl: './school-flow.html',
  styleUrl: './school-flow.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SchoolFlow {
  protected readonly flows = SCHOOL_FLOWS;
  protected readonly flowIndex = signal(0);
  protected readonly steps = computed(() => this.flows[this.flowIndex()].steps);
  /** Returns to the first step whenever the job changes. */
  protected readonly stepIndex = linkedSignal({
    source: this.flowIndex,
    computation: () => 0,
  });
  /** True once the visitor has chosen a job, which then repeats instead of giving way. */
  private readonly picked = signal(false);

  protected showNext(): void {
    if (this.stepIndex() < this.steps().length - 1) {
      this.stepIndex.update((index) => index + 1);
    } else if (this.picked()) {
      this.stepIndex.set(0);
    } else {
      this.flowIndex.update((index) => (index + 1) % this.flows.length);
    }
  }

  protected pick(index: number): void {
    this.picked.set(true);
    this.flowIndex.set(index);
    this.stepIndex.set(0);
  }
}
