import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { SITE } from '../../../../core/config/site.config';
import { HERO } from '../../../../data/hero.data';
import { RequestDemo } from '../../../../shared/directives/request-demo';
import { Icon } from '../../../../shared/ui/icon/icon';
import { Phone } from '../../../../shared/ui/phone/phone';
import { PhoneHeader } from '../../../../shared/ui/phone/phone-header';
import { onScrollFrame, prefersReducedMotion } from '../../../../shared/utils/motion';

/** Scroll distance after which the laptop faces the visitor. */
const TURN_DISTANCE_PX = 420;

@Component({
  selector: 'app-hero',
  imports: [Icon, Phone, PhoneHeader, RequestDemo],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly content = HERO;
  protected readonly whatsappUrl = SITE.whatsappUrl;
  /** 0 while the laptop is tilted, 1 when it is straight. */
  protected readonly turn = signal(0);

  constructor() {
    onScrollFrame(() => {
      if (!prefersReducedMotion()) {
        this.turn.set(Math.min(1, window.scrollY / TURN_DISTANCE_PX));
      }
    });
  }
}
