import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BENEFITS } from '../../../../data/benefits.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-benefits',
  imports: [Icon, Reveal, SectionHeading],
  templateUrl: './benefits.html',
  styleUrl: './benefits.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Benefits {
  protected readonly benefits = BENEFITS;
}
