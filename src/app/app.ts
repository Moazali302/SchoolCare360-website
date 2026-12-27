import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './layout/footer/footer';
import { Header } from './layout/header/header';
import { RequestDemoDialog } from './layout/request-demo-dialog/request-demo-dialog';
import { WhatsappButton } from './layout/whatsapp-button/whatsapp-button';

@Component({
  imports: [RouterOutlet, Header, Footer, RequestDemoDialog, WhatsappButton],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  constructor() {
    // Router links to a section stop below the sticky header, like scroll-padding-top in base.css.
    inject(ViewportScroller).setOffset([0, 84]);
  }
}
