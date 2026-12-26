import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { HomeSelectionService } from '../../../../core/services/home-selection.service';
import { OFFICE_AREAS } from '../../../../data/back-office.data';
import { Autoplay } from '../../../../shared/directives/autoplay';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

/** Area, then feature, then the card it brings to the front of the stack. */
@Component({
  selector: 'app-back-office',
  imports: [Autoplay, Icon, SectionHeading],
  templateUrl: './back-office.html',
  styleUrl: './back-office.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BackOffice {
  protected readonly selection = inject(HomeSelectionService);

  protected readonly areas = OFFICE_AREAS;
  protected readonly features = computed(() => this.areas[this.selection.area()].features);
  /** Returns to the first feature whenever the area changes. */
  protected readonly featureIndex = linkedSignal({
    source: this.selection.area,
    computation: () => 0,
  });

  protected showNext(): void {
    if (this.featureIndex() < this.features().length - 1) {
      this.featureIndex.update((index) => index + 1);
    } else {
      this.selection.area.update((area) => (area + 1) % this.areas.length);
    }
  }

  protected pickFeature(index: number): void {
    this.selection.areaPicked.set(true);
    this.featureIndex.set(index);
  }

  /** 0 is the front card, larger numbers sit further back. */
  protected depthOf(index: number): number {
    const count = this.features().length;
    return (index - this.featureIndex() + count) % count;
  }
}
