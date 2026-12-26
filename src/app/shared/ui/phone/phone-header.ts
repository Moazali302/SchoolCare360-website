import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Navy title bar of an app screen, with the phone's status line when `time` is given. */
@Component({
  selector: 'app-phone-header',
  template: `
    @if (time()) {
      <div class="status">{{ time() }}<i></i></div>
    }
    <p>{{ subtitle() }}</p>
    <b>{{ title() }}</b>
  `,
  styles: `
    :host {
      display: block;
      padding-bottom: 1.2em;
      background: var(--color-navy-900);
      color: #fff;
    }
    .status {
      display: flex;
      justify-content: space-between;
      padding: 1em 2em 0.5em;
      font-weight: 600;
    }
    .status i {
      width: 1.7em;
      height: 0.85em;
      margin-top: 0.25em;
      border: 0.1em solid;
      border-radius: 0.25em;
      background: linear-gradient(90deg, currentColor 75%, transparent 0);
    }
    p {
      padding: 0.5em 1.4em 0;
      color: #c6d0f2;
      font-size: 0.95em;
    }
    b {
      display: block;
      padding: 0 0.92em;
      font: 700 1.45em/1.25 var(--font-display);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhoneHeader {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly time = input<string>();
}
