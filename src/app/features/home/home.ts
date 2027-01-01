import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SITE } from '../../core/config/site.config';
import { SeoService } from '../../core/services/seo.service';
import { Hero } from './sections/hero/hero';
import { FeatureStrip } from './sections/feature-strip/feature-strip';
import { NewFeatures } from './sections/new-features/new-features';
import { StudentStory } from './sections/student-story/student-story';
import { ModuleOverview } from './sections/module-overview/module-overview';
import { Roles } from './sections/roles/roles';
import { LiveAttendance } from './sections/live-attendance/live-attendance';
import { ModuleCards } from './sections/module-cards/module-cards';
import { FeeOverview } from './sections/fee-overview/fee-overview';
import { SchoolFlow } from './sections/school-flow/school-flow';
import { BackOffice } from './sections/back-office/back-office';
import { SchoolYear } from './sections/school-year/school-year';
import { BeforeAfter } from './sections/before-after/before-after';
import { Benefits } from './sections/benefits/benefits';
import { PrintRoom } from './sections/print-room/print-room';
import { Security } from './sections/security/security';
import { GetStarted } from './sections/get-started/get-started';
import { Pricing } from './sections/pricing/pricing';
import { Reviews } from './sections/reviews/reviews';
import { Faq } from './sections/faq/faq';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    FeatureStrip,
    NewFeatures,
    StudentStory,
    ModuleOverview,
    Roles,
    LiveAttendance,
    ModuleCards,
    FeeOverview,
    SchoolFlow,
    BackOffice,
    SchoolYear,
    BeforeAfter,
    Benefits,
    PrintRoom,
    Security,
    GetStarted,
    Pricing,
    Reviews,
    Faq,
    Contact,
  ],
  templateUrl: './home.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  private readonly seo = inject(SeoService);

  constructor() {
    this.seo.update({
      title: 'SchoolCare360 | School Management System in Pakistan',
      description: SITE.description,
      path: '/',
    });

    const organizationId = `${SITE.url}/#organization`;
    const socialPages = SITE.social.map((page) => page.url).filter(Boolean);

    this.seo.setJsonLd('organization', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': organizationId,
          name: SITE.name,
          url: SITE.url,
          logo: `${SITE.url}${SITE.logo}`,
          description: SITE.description,
          email: SITE.email,
          telephone: SITE.phone,
          areaServed: { '@type': 'Country', name: 'Pakistan' },
          ...(socialPages.length ? { sameAs: socialPages } : {}),
        },
        {
          '@type': 'WebSite',
          name: SITE.name,
          alternateName: ['School Care 360', 'SchoolCare 360'],
          url: `${SITE.url}/`,
          publisher: { '@id': organizationId },
        },
      ],
    });
  }
}
