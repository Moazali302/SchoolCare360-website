import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PRINTED_PAPERS } from '../../../../data/print-room.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-print-room',
  imports: [Reveal, SectionHeading],
  templateUrl: './print-room.html',
  styleUrl: './print-room.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrintRoom {
  protected readonly papers = PRINTED_PAPERS;
}
