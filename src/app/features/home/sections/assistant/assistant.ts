import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { ASSISTANT_ANSWERS } from '../../../../data/assistant.data';
import { Reveal } from '../../../../shared/directives/reveal';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-assistant',
  imports: [Reveal, SectionHeading],
  templateUrl: './assistant.html',
  styleUrl: './assistant.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Assistant {
  protected readonly answers = ASSISTANT_ANSWERS;
  protected readonly active = signal(ASSISTANT_ANSWERS[0]);
}
