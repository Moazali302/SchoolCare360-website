import { Injectable, signal } from '@angular/core';

/** Choices on the home page that a menu link can also make from outside the section. */
@Injectable({ providedIn: 'root' })
export class HomeSelectionService {
  readonly role = signal(0);
  readonly area = signal(0);
  /** True once the visitor has chosen an area, so the section stops moving on by itself. */
  readonly areaPicked = signal(false);

  pickArea(index: number): void {
    this.area.set(index);
    this.areaPicked.set(true);
  }
}
