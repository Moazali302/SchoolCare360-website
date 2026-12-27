import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { EnquiryForm } from '../../../../shared/ui/enquiry-form/enquiry-form';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-contact',
  imports: [EnquiryForm, Icon, SectionHeading],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Contact {
  protected readonly site = SITE;
  protected readonly socialStatus = signal('');
}
