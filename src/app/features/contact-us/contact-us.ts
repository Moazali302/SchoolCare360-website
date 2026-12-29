import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { CALLBACK_CTA, CONTACT_BANNER, CONTACT_CARDS } from '../../data/contact.data';
import { RequestDemo } from '../../shared/directives/request-demo';
import { Reveal } from '../../shared/directives/reveal';
import { EnquiryForm } from '../../shared/ui/enquiry-form/enquiry-form';
import { PageBanner } from '../../shared/ui/page-banner/page-banner';

@Component({
  selector: 'app-contact-us',
  imports: [EnquiryForm, PageBanner, RequestDemo, Reveal],
  templateUrl: './contact-us.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactUs {
  protected readonly banner = CONTACT_BANNER;
  protected readonly cards = CONTACT_CARDS;
  protected readonly callback = CALLBACK_CTA;

  constructor() {
    const seo = inject(SeoService);

    seo.update({
      title: 'Contact SchoolCare360 | Demo, Pricing and Support',
      description:
        'Call, WhatsApp or email the SchoolCare360 team about pricing, demos or your school’s setup.',
      path: '/contact-us',
    });

    seo.setJsonLd('contact-page', {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact SchoolCare360',
      url: `${SITE.url}/contact-us`,
      mainEntity: {
        '@type': 'Organization',
        name: SITE.name,
        url: SITE.url,
        email: SITE.email,
      },
    });
  }
}
