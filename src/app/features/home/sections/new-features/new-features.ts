import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NEW_FEATURES } from '../../../../data/new-features.data';
import { Autoplay } from '../../../../shared/directives/autoplay';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

/** Shows the latest features one after another, until the visitor chooses one. */
@Component({
  selector: 'app-new-features',
  imports: [Autoplay, Icon, RouterLink, SectionHeading],
  templateUrl: './new-features.html',
  styleUrl: './new-features.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewFeatures {
  protected readonly features = NEW_FEATURES;
  protected readonly activeIndex = signal(0);
  protected readonly active = computed(() => this.features[this.activeIndex()]);
  protected readonly takenOver = signal(false);

  protected showNext(): void {
    this.activeIndex.update((index) => (index + 1) % this.features.length);
  }

  protected pick(index: number): void {
    this.takenOver.set(true);
    this.activeIndex.set(index);
  }
}
