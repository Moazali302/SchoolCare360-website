import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  imports: [RouterLink],
  template: `
    <a
      routerLink="/"
      class="font-display flex items-center gap-1.5 text-lg font-extrabold tracking-[-0.03em] whitespace-nowrap text-white min-[360px]:text-xl sm:gap-2 sm:text-2xl"
      aria-label="SchoolCare360 home"
    >
      <svg class="size-8 shrink-0 sm:size-10" viewBox="0 0 512 512" aria-hidden="true">
        <circle
          cx="256"
          cy="256"
          r="208"
          fill="none"
          stroke="currentColor"
          stroke-width="40"
          stroke-linecap="round"
          stroke-dasharray="262 64.726"
          transform="rotate(-126.085 256 256)"
        />
        <path
          d="M256 118 388 177 256 236 124 177Z"
          fill="currentColor"
          stroke="currentColor"
          stroke-width="10"
          stroke-linejoin="round"
        />
        <g class="fill-gold-500">
          <path
            d="M256 394C198 350 154 314 154 271 154 243 176 226 203 226 229 226 247 242 256 264 265 242 283 226 309 226 336 226 358 243 358 271 358 314 314 350 256 394Z"
          />
          <path class="stroke-gold-500" d="M388 177V250" stroke-width="13" stroke-linecap="round" />
          <circle cx="388" cy="264" r="17" />
        </g>
      </svg>
      <span>School<span class="text-gold-500">Care</span>360</span>
    </a>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class Logo {}
