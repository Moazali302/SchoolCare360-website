import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { LOGIN_OPTIONS } from '../../data/navigation.data';

@Component({
  selector: 'app-login-dialog',
  templateUrl: './login-dialog.html',
  styleUrl: './login-dialog.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginDialog {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly portalUrl = SITE.portalUrl;
  protected readonly options = LOGIN_OPTIONS;

  open(): void {
    this.dialog().nativeElement.showModal();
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
