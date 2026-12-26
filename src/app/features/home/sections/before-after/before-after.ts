import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { JOB_COMPARISONS } from '../../../../data/before-after.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

const countSteps = (key: 'manual' | 'withApp'): number =>
  JOB_COMPARISONS.reduce((total, row) => total + row[key].length, 0);

@Component({
  selector: 'app-before-after',
  imports: [NgTemplateOutlet, Reveal, SectionHeading],
  templateUrl: './before-after.html',
  styleUrl: './before-after.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BeforeAfter {
  protected readonly rows = JOB_COMPARISONS;
  protected readonly manualTotal = countSteps('manual');
  protected readonly withAppTotal = countSteps('withApp');

  protected stepLabel(count: number): string {
    return `${count} step${count > 1 ? 's' : ''}`;
  }
}
