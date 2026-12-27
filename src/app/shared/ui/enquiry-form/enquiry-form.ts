import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../../../core/config/site.config';
import { EnquiryKind, EnquiryService } from '../../../core/services/enquiry.service';
import { toPakistanPhone } from '../../utils/phone';

const TOO_MANY_REQUESTS = 429;

/** The contact and demo request form. Its entries appear in the superadmin portal. */
@Component({
  selector: 'app-enquiry-form',
  imports: [ReactiveFormsModule],
  templateUrl: './enquiry-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnquiryForm {
  readonly kind = input.required<EnquiryKind>();

  private readonly enquiries = inject(EnquiryService);

  protected readonly whatsappUrl = SITE.whatsappUrl;
  protected readonly isDemo = computed(() => this.kind() === 'demo');
  protected readonly status = signal<'editing' | 'sending' | 'sent'>('editing');
  protected readonly phoneError = signal(false);
  protected readonly sendError = signal('');

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    school: '',
    phone: ['', Validators.required],
    message: '',
  });

  protected submit(): void {
    if (this.form.invalid || this.status() === 'sending') {
      return;
    }

    const value = this.form.getRawValue();
    const phone = toPakistanPhone(value.phone);
    this.phoneError.set(!phone);
    this.sendError.set('');
    if (!phone) {
      return;
    }

    this.status.set('sending');
    this.enquiries
      .send(this.kind(), {
        fullName: value.name.trim(),
        schoolName: value.school.trim() || undefined,
        email: value.email.trim(),
        phone,
        message: value.message.trim() || undefined,
      })
      .subscribe({
        next: () => {
          this.status.set('sent');
          this.form.reset();
        },
        error: ({ status }: HttpErrorResponse) => {
          this.status.set('editing');
          this.sendError.set(
            status === TOO_MANY_REQUESTS
              ? 'You have sent several messages already. Please wait 15 minutes, or'
              : 'Your message could not be sent. Please try again, or',
          );
        },
      });
  }
}
