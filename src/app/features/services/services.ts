import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { SERVICES } from '../../data/services.data';
import { RequestDemo } from '../../shared/directives/request-demo';
import { ServiceGrid } from '../../shared/ui/service-grid/service-grid';

@Component({
  selector: 'app-services',
  imports: [RequestDemo, ServiceGrid],
  templateUrl: './services.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Services {
  protected readonly heroImage = '/images/services/exams.webp';
  protected readonly serviceCount = SERVICES.length;

  constructor() {
    const seo = inject(SeoService);

    seo.update({
      title: 'School Management System Features | SchoolCare360',
      description:
        'Explore the SchoolCare360 school management system: admissions, attendance, fees, exams, timetables, parent portal, leaves, complaints and more.',
      path: '/services',
    });

    seo.setJsonLd('services', {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'SchoolCare360 services',
      itemListElement: SERVICES.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: service.title,
        url: `${SITE.url}/services/${service.slug}`,
      })),
    });
  }
}
