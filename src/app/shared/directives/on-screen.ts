import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/** Tracks whether the element is on screen, and marks it with `is-on-screen` while it is. */
@Directive({
  selector: '[appOnScreen]',
  host: { '[class.is-on-screen]': 'visible()' },
})
export class OnScreen {
  readonly visible = signal(false);

  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => this.visible.set(entry.isIntersecting),
        { threshold: 0.2 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
