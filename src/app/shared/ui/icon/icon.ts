import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { BRAND_ICONS, IconName, LINE_ICONS } from './icons';

@Component({
  selector: 'app-icon',
  template: `
    <svg
      viewBox="0 0 24 24"
      [attr.width]="size()"
      [attr.height]="size()"
      [attr.fill]="brandPath() ? 'currentColor' : 'none'"
      [attr.stroke]="brandPath() ? null : 'currentColor'"
      [attr.stroke-width]="strokeWidth()"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path [attr.d]="path()" />
    </svg>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex flex-none' },
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(22);
  readonly strokeWidth = input(1.9);

  protected readonly brandPath = computed(
    () => (BRAND_ICONS as Partial<Record<IconName, string>>)[this.name()],
  );
  protected readonly path = computed(
    () => this.brandPath() ?? LINE_ICONS[this.name() as keyof typeof LINE_ICONS],
  );
}
