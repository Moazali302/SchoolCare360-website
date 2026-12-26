import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeSelectionService } from '../../../../core/services/home-selection.service';
import { MODULE_LINKS } from '../../../../data/module-overview.data';
import { Autoplay } from '../../../../shared/directives/autoplay';
import { Reveal } from '../../../../shared/directives/reveal';
import { ModuleLink } from '../../../../shared/models/home-sections.model';
import { Icon } from '../../../../shared/ui/icon/icon';
import { SectionHeading } from '../../../../shared/ui/section-heading/section-heading';

/** A module and its line in the student record light up together. */
@Component({
  selector: 'app-module-overview',
  imports: [NgTemplateOutlet, RouterLink, Autoplay, Reveal, Icon, SectionHeading],
  templateUrl: './module-overview.html',
  styleUrl: './module-overview.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModuleOverview {
  private readonly selection = inject(HomeSelectionService);

  protected readonly modules = MODULE_LINKS;
  protected readonly leftModules = MODULE_LINKS.slice(0, 4);
  protected readonly rightModules = MODULE_LINKS.slice(4);
  protected readonly active = signal(MODULE_LINKS[0]);
  protected readonly takenOver = signal(false);

  protected showNext(): void {
    const next = this.modules.indexOf(this.active()) + 1;
    this.active.set(this.modules[next % this.modules.length]);
  }

  protected pick(module: ModuleLink): void {
    this.takenOver.set(true);
    this.active.set(module);
  }

  protected follow(module: ModuleLink): void {
    if (module.area !== undefined) {
      this.selection.pickArea(module.area);
    }
  }
}
