import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  effect,
  inject,
  viewChild,
} from '@angular/core';
import { RequestDemoService } from '../../core/services/request-demo.service';
import { EnquiryForm } from '../../shared/ui/enquiry-form/enquiry-form';

@Component({
  selector: 'app-request-demo-dialog',
  imports: [EnquiryForm],
  templateUrl: './request-demo-dialog.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RequestDemoDialog {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly isOpen = inject(RequestDemoService).isOpen;

  constructor() {
    effect(() => {
      if (this.isOpen()) {
        this.dialog().nativeElement.showModal();
      }
    });
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  /** A click that lands on the dialog element itself is a click on the backdrop. */
  protected closeOnBackdrop(event: Event): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }
}
