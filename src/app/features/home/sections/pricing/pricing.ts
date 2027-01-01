import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { SeoService } from '../../../../core/services/seo.service';
import { PLAN_COMPARISON, PRICING_HEADER, PRICING_PLANS } from '../../../../data/pricing.data';
import { RequestDemo } from '../../../../shared/directives/request-demo';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

@Component({
  selector: 'app-pricing',
  imports: [DecimalPipe, RequestDemo, SectionHeading],
  templateUrl: './pricing.html',
  styleUrl: './pricing.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Pricing {
  protected readonly header = PRICING_HEADER;
  protected readonly plans = PRICING_PLANS;
  protected readonly comparison = PLAN_COMPARISON;

  constructor() {
    inject(SeoService).setJsonLd('software', {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: SITE.name,
      description: SITE.description,
      url: SITE.url,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      offers: PRICING_PLANS.map((plan) => ({
        '@type': 'Offer',
        name: plan.name,
        price: plan.price,
        priceCurrency: 'PKR',
        description: 'Per month, includes a 15-day free trial',
      })),
    });
  }
}
