import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ACCESS_ROLES, ACCESS_ROWS, SAFETY_POINTS } from '../../../../data/access.data';
import { AccessLevel } from '../../../../shared/models/home-sections.model';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-security',
  imports: [SectionHeading],
  templateUrl: './security.html',
  styleUrl: './security.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Security {
  protected readonly roles = ACCESS_ROLES;
  protected readonly rows = ACCESS_ROWS;
  protected readonly points = SAFETY_POINTS;
  protected readonly levelClass: Record<AccessLevel, string> = {
    Full: 'full',
    Own: 'limited',
    View: 'limited',
    None: 'none',
  };
}
