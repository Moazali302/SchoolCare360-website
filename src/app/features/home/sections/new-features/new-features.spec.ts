import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { NEW_FEATURES } from '../../../../data/new-features.data';
import { SERVICES } from '../../../../data/services.data';
import { NewFeatures } from './new-features';

describe('NewFeatures', () => {
  it('shows the chosen feature with its screen and a link to the details', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(NewFeatures);
    const page: HTMLElement = fixture.nativeElement;
    await fixture.whenStable();

    page.querySelectorAll<HTMLButtonElement>('.names button')[2].click();
    await fixture.whenStable();

    const feature = NEW_FEATURES[2];
    expect(page.querySelector('.spotlight h3')?.textContent).toBe(feature.title);
    expect(page.querySelector('.screen img')?.getAttribute('src')).toBe(feature.image.src);
    expect(page.querySelector('.spotlight a')?.getAttribute('href')).toBe(
      `/services/${feature.service}`,
    );
  });

  it('links only to services that have a page', () => {
    const slugs = SERVICES.map((service) => service.slug);
    expect(NEW_FEATURES.filter((feature) => !slugs.includes(feature.service))).toEqual([]);
  });
});
