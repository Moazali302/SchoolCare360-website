import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `
    <a
      routerLink="/"
      class="font-display text-2xl font-extrabold tracking-[-0.03em] text-white"
      aria-label="TaleemHub home"
      >Taleem<span class="text-gold-500">Hub</span></a
    >
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class Logo {}
