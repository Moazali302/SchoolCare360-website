import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Phone frame. Resize it with the `--phone-width` CSS variable. */
@Component({
  selector: 'app-phone',
  template: '<div class="display"><ng-content /></div>',
  styleUrl: './phone.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Phone {}
