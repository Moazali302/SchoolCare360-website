import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FEATURE_STRIP } from '../../../../data/hero.data';

/** Moving line of feature names. The list is repeated so the loop has no visible seam. */
@Component({
  selector: 'app-feature-strip',
  template: `
    <div class="strip" aria-hidden="true">
      <div>
        @for (copy of copies; track copy) {
          @for (feature of features; track feature) {
            <span>{{ feature }}</span>
          }
        }
      </div>
    </div>
  `,
  styleUrl: './feature-strip.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureStrip {
  protected readonly features = FEATURE_STRIP;
  protected readonly copies = [1, 2, 3, 4];
}
