import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { Icon } from '../../shared/ui/icon/icon';

@Component({
  selector: 'app-whatsapp-button',
  imports: [Icon],
  template: `
    <a
      [href]="whatsappUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      class="fixed right-3 bottom-3 z-[15] grid size-[50px] place-items-center rounded-full bg-[#128c4b] text-white shadow-[0_14px_28px_-8px_#0008] transition-transform hover:scale-110 sm:right-[18px] sm:bottom-[18px] sm:size-[60px]"
    >
      <app-icon name="whatsapp" [size]="30" />
    </a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WhatsappButton {
  protected readonly whatsappUrl = SITE.whatsappUrl;
}
