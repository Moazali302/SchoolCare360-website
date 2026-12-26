import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SITE } from '../../../../core/config/site.config';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

const REQUESTS = ['Book a demo', 'Ask about pricing', 'Get support'];

/** Prepares a message that the visitor sends from their own WhatsApp or mail app. */
@Component({
  selector: 'app-contact',
  imports: [Icon, ReactiveFormsModule, SectionHeading],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly site = SITE;
  protected readonly requests = REQUESTS;
  protected readonly socialStatus = signal('');
  protected readonly sendLinks = signal<{ whatsapp: string; email: string } | null>(null);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    school: ['', Validators.required],
    request: REQUESTS[0],
    message: '',
  });

  protected prepareMessage(): void {
    if (this.form.invalid) {
      return;
    }

    const { name, email, phone, school, request, message } = this.form.getRawValue();
    const lines = [
      'Assalam-o-alaikum TaleemHub,',
      `I would like to: ${request}`,
      `Name: ${name.trim()}`,
      `School: ${school.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      ...(message.trim() ? ['', message.trim()] : []),
    ];
    const text = encodeURIComponent(lines.join('\n'));
    const subject = encodeURIComponent(`TaleemHub: ${request}`);

    this.sendLinks.set({
      whatsapp: `${SITE.whatsappUrl}?text=${text}`,
      email: `mailto:${SITE.email}?subject=${subject}&body=${text}`,
    });
  }
}
