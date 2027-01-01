import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PAYMENT_METHODS, PAYMENT_STEPS, SAMPLE_VOUCHER } from '../../../../data/fee-overview.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';
import { formatRupees } from '../../../../shared/utils/format';
import { injectTimeline } from '../../../../shared/utils/motion';
import { FeeChart } from './fee-chart/fee-chart';

type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** Recording a payment stamps the sample voucher, walks through the steps and updates the chart. */
@Component({
  selector: 'app-fee-overview',
  imports: [FeeChart, Reveal, SectionHeading],
  templateUrl: './fee-overview.html',
  styleUrl: './fee-overview.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeeOverview {
  private readonly timeline = injectTimeline();

  protected readonly voucher = SAMPLE_VOUCHER;
  protected readonly methods = PAYMENT_METHODS;
  protected readonly steps = PAYMENT_STEPS;
  protected readonly formatRupees = formatRupees;

  protected readonly paidWith = signal<PaymentMethod | null>(null);
  protected readonly currentStep = signal(0);
  protected readonly settledAmount = signal(0);
  protected readonly status = computed(() => {
    const method = this.paidWith();
    return method
      ? `Received ${method.paidBy}. The family sees the voucher as paid.`
      : 'The voucher is unpaid.';
  });

  /** Choosing the same method again takes the payment back. */
  protected togglePayment(method: PaymentMethod): void {
    this.timeline.clear();

    if (this.paidWith() === method) {
      this.paidWith.set(null);
      this.currentStep.set(0);
      this.settledAmount.set(0);
      return;
    }

    this.paidWith.set(method);
    this.currentStep.set(1);
    this.timeline.after(600, () => this.currentStep.set(2));
    this.timeline.after(1200, () => {
      this.currentStep.set(3);
      this.settledAmount.set(this.voucher.total);
    });
  }
}
