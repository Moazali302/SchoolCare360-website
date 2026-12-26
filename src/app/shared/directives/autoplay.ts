import { computed, Directive, effect, inject, input, output, signal } from '@angular/core';
import { prefersReducedMotion } from '../utils/motion';
import { OnScreen } from './on-screen';

/**
 * Emits `autoplayTick` on an interval while the element is on screen.
 * It waits while keyboard focus is inside, and stays quiet for visitors who prefer reduced motion.
 */
@Directive({
  selector: '[appAutoplay]',
  hostDirectives: [OnScreen],
  host: {
    '(focusin)': 'focused.set(true)',
    '(focusout)': 'focused.set(false)',
  },
})
export class Autoplay {
  readonly intervalMs = input.required<number>({ alias: 'appAutoplay' });
  /** Set to true once the visitor takes over. */
  readonly autoplayStopped = input(false);
  readonly autoplayTick = output<void>();

  protected readonly focused = signal(false);
  private readonly onScreen = inject(OnScreen);
  private readonly running = computed(
    () => this.onScreen.visible() && !this.focused() && !this.autoplayStopped(),
  );

  constructor() {
    effect((onCleanup) => {
      if (!this.running() || prefersReducedMotion()) {
        return;
      }
      const timer = setInterval(() => this.autoplayTick.emit(), this.intervalMs());
      onCleanup(() => clearInterval(timer));
    });
  }
}
