import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HomeSelectionService } from '../../../../core/services/home-selection.service';
import { ROLES } from '../../../../data/roles.data';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-roles',
  imports: [SectionHeading],
  templateUrl: './roles.html',
  styleUrl: './roles.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Roles {
  protected readonly roles = ROLES;
  protected readonly activeIndex = inject(HomeSelectionService).role;
}
