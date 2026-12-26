import { ChangeDetectionStrategy, Component, computed, input, linkedSignal } from '@angular/core';
import { FEE_MONTHS } from '../../../../../data/fee-overview.data';
import { Reveal } from '../../../../../shared/directives/reveal';
import { formatRupees, percentOf } from '../../../../../shared/utils/format';

const CHART_TOP = 2_400_000;
const CURRENT_MONTH = FEE_MONTHS.length - 1;

/** Stacked monthly chart. A settled amount moves from pending to collected in the last month. */
@Component({
  selector: 'app-fee-chart',
  imports: [Reveal],
  templateUrl: './fee-chart.html',
  styleUrl: './fee-chart.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeeChart {
  readonly settledAmount = input.required<number>();

  protected readonly gridLines = [
    { label: '2.4M', top: '0%' },
    { label: '1.6M', top: '33.33%' },
    { label: '0.8M', top: '66.67%' },
    { label: '0', top: '100%' },
  ];

  protected readonly months = computed(() =>
    FEE_MONTHS.map((month, index) => {
      const settled = index === CURRENT_MONTH ? this.settledAmount() : 0;
      const collected = month.collected + settled;
      const pending = month.pending - settled;
      const { name, overdue } = month;

      return {
        name,
        rate: percentOf(collected, collected + pending + overdue),
        parts: [
          { label: 'Collected', tone: 'collected', amount: collected },
          { label: 'Pending', tone: 'pending', amount: pending },
          { label: 'Overdue', tone: 'overdue', amount: overdue },
        ].map((part) => ({
          ...part,
          text: formatRupees(part.amount),
          height: `${(part.amount / CHART_TOP) * 100}%`,
        })),
      };
    }),
  );

  /** A payment brings the visitor back to the current month and flashes the changed rows. */
  protected readonly selectedIndex = linkedSignal({
    source: this.settledAmount,
    computation: () => CURRENT_MONTH,
  });
  protected readonly justChanged = linkedSignal<number, boolean>({
    source: this.settledAmount,
    computation: (_, previous) => previous !== undefined,
  });
  protected readonly selected = computed(() => this.months()[this.selectedIndex()]);

  protected select(index: number): void {
    this.selectedIndex.set(index);
    this.justChanged.set(false);
  }
}
