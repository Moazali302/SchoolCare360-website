import { ChangeDetectionStrategy, Component } from '@angular/core';
import {
  AUDIENCES,
  GRADEBOOK,
  LEAVE_REQUESTS,
  NOTICES,
  SEARCH_RESULTS,
  TIMETABLE,
} from '../../../../data/module-cards.data';
import { OnScreen } from '../../../../shared/directives/on-screen';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

/** Module cards with looping previews. The loops only run while the cards are on screen. */
@Component({
  selector: 'app-module-cards',
  imports: [Icon, OnScreen, SectionHeading],
  templateUrl: './module-cards.html',
  styleUrl: './module-cards.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModuleCards {
  protected readonly gradebook = GRADEBOOK;
  protected readonly timetable = TIMETABLE;
  protected readonly search = SEARCH_RESULTS;
  protected readonly leaveRequests = LEAVE_REQUESTS;
  protected readonly audiences = AUDIENCES;
  /** Listed twice so the scrolling loop has no visible seam. */
  protected readonly notices = [...NOTICES, ...NOTICES];
}
