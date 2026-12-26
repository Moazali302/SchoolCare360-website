import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-accordion-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <details
      class="group"
      [class]="
        variant() === 'card'
          ? 'rounded-[14px] border border-line bg-white px-5 transition-shadow open:border-gold-500 open:shadow-lg open:shadow-navy-700/10 sm:px-6'
          : 'border-b border-line'
      "
      [open]="open()"
    >
      <summary
        class="flex cursor-pointer list-none items-center gap-4 py-5.5 font-display text-base font-bold sm:text-lg [&::-webkit-details-marker]:hidden"
      >
        @if (number() !== undefined) {
          <span
            class="grid size-8 flex-none place-items-center rounded-[10px] bg-gold-500 text-[.95rem]"
          >
            {{ number() }}
          </span>
        }
        <span class="flex-1">{{ title() }}</span>
        <span
          class="text-[26px] leading-none text-navy-700 transition-[rotate] duration-[250ms] group-open:rotate-45"
          aria-hidden="true"
          >+</span
        >
      </summary>
      <div class="flex flex-col gap-3 pb-6">
        <ng-content />
      </div>
    </details>
  `,
})
export class AccordionItem {
  readonly title = input.required<string>();
  readonly number = input<number>();
  readonly open = input(false);
  /** 'card' is a bordered box, 'line' is a plain row with a divider. */
  readonly variant = input<'card' | 'line'>('card');
}
