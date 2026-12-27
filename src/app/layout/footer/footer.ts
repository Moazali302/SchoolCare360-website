import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { FOOTER_GROUPS } from '../../data/navigation.data';
import { RequestDemo } from '../../shared/directives/request-demo';
import { Icon } from '../../shared/ui/icon/icon';
import { Logo } from '../logo';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Icon, Logo, RequestDemo],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly groups = FOOTER_GROUPS;
  protected readonly currentYear = new Date().getFullYear();
  protected readonly contacts = [
    { icon: 'mail', label: SITE.email, href: `mailto:${SITE.email}` },
    { icon: 'phone', label: SITE.phoneLocal, href: SITE.phoneHref },
    { icon: 'whatsapp', label: 'Chat on WhatsApp', href: SITE.whatsappUrl },
  ] as const;
  /** Only pages that already have an address. */
  protected readonly socialPages = SITE.social.filter((page) => page.url);
}
