import { Injectable, signal } from '@angular/core';

/** Lets any "Request a demo" button open the dialog that lives in the app shell. */
@Injectable({ providedIn: 'root' })
export class RequestDemoService {
  readonly isOpen = signal(false);
}
