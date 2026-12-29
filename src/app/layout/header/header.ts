import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../core/config/site.config';
import { HomeSelectionService } from '../../core/services/home-selection.service';
import { NAV_MENUS } from '../../data/navigation.data';
import { NavItem } from '../../shared/models/nav.model';
import { RequestDemo } from '../../shared/directives/request-demo';
import { Icon } from '../../shared/ui/icon/icon';
import { onScrollFrame, prefersReducedMotion } from '../../shared/utils/motion';
import { Logo } from '../logo';

@Component({
  selector: 'app-header',
  imports: [RouterLink, Icon, Logo, RequestDemo],
  templateUrl: './header.html',
  styleUrl: './header.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'contents',
    '(document:click)': 'closeDropdownFromOutside($event)',
    '(document:keydown.escape)': 'closeAll()',
  },
})
export class Header {
  private readonly selection = inject(HomeSelectionService);
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;

  protected readonly menus = NAV_MENUS;
  protected readonly portalUrl = SITE.portalUrl;
  protected readonly isMenuOpen = signal(false);
  protected readonly openDropdown = signal<string | null>(null);
  protected readonly scrollProgress = signal(0);

  constructor() {
    onScrollFrame(() => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      this.scrollProgress.set(
        prefersReducedMotion() || distance <= 0 ? 0 : window.scrollY / distance,
      );
    });
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected toggleDropdown(label: string): void {
    this.openDropdown.update((current) => (current === label ? null : label));
  }

  protected follow(link: NavItem): void {
    if (link.role !== undefined) {
      this.selection.role.set(link.role);
    }
    if (link.area !== undefined) {
      this.selection.pickArea(link.area);
    }
    this.closeAll();
  }

  protected closeAll(): void {
    this.openDropdown.set(null);
    this.isMenuOpen.set(false);
  }

  protected closeDropdownFromOutside(event: Event): void {
    const dropdown = (event.target as Element).closest('.dropdown');
    if (!dropdown || !this.element.contains(dropdown)) {
      this.openDropdown.set(null);
    }
  }
}
