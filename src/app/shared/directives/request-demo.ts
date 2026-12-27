import { Directive, inject } from '@angular/core';
import { RequestDemoService } from '../../core/services/request-demo.service';

/** Makes a button open the demo request form. */
@Directive({
  selector: 'button[appRequestDemo]',
  host: { type: 'button', 'aria-haspopup': 'dialog', '(click)': 'requestDemo.isOpen.set(true)' },
})
export class RequestDemo {
  protected readonly requestDemo = inject(RequestDemoService);
}
