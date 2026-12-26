import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { prefersReducedMotion } from '../utils/motion';

/** Adds `is-revealed` the first time the element scrolls into view, which starts its animations. */
@Directive({ selector: '[appReveal]' })
export class Reveal {
  constructor() {
    const element: HTMLElement = inject(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (prefersReducedMotion()) {
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) {
            return;
          }
          element.classList.add('is-revealed');
          observer.disconnect();
        },
        { threshold: 0.12 },
      );

      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
