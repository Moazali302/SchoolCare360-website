import { isDevMode } from '@angular/core';

/** The same API the portal uses. `ng serve` talks to one running on this computer. */
export const apiUrl = (): string =>
  isDevMode() ? 'http://localhost:3000/v1' : 'https://taleem-hub-api.onrender.com/v1';
