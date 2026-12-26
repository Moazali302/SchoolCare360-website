import { afterNextRender, DestroyRef, inject } from '@angular/core';

/** Browser only. Treats an environment without matchMedia (unit tests) as reduced motion. */
export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? true;
}

/**
 * Runs `callback` once after render, then at most once per frame while the page scrolls or resizes.
 * Must be called in an injection context.
 */
export function onScrollFrame(callback: () => void): void {
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    let frameId = 0;
    const schedule = (): void => {
      frameId ||= requestAnimationFrame(() => {
        frameId = 0;
        callback();
      });
    };

    callback();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    destroyRef.onDestroy(() => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    });
  });
}

export interface Timeline {
  /** Runs `step` after `delayMs`, or at once when the visitor prefers reduced motion. */
  after(delayMs: number, step: () => void): void;
  /** Cancels every step that has not run yet. */
  clear(): void;
}

/** A cancellable list of delayed steps, cleaned up with the component. */
export function injectTimeline(): Timeline {
  let timers: ReturnType<typeof setTimeout>[] = [];

  const timeline: Timeline = {
    after(delayMs, step) {
      if (prefersReducedMotion()) {
        step();
      } else {
        timers.push(setTimeout(step, delayMs));
      }
    },
    clear() {
      timers.forEach(clearTimeout);
      timers = [];
    },
  };

  inject(DestroyRef).onDestroy(() => timeline.clear());
  return timeline;
}
