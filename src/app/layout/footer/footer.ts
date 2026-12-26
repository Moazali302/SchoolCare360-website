import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { FOOTER_GROUPS } from '../../data/navigation.data';
import { Logo } from '../logo';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Logo],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly site = SITE;
  protected readonly groups = FOOTER_GROUPS;
  protected readonly currentYear = new Date().getFullYear();
}
