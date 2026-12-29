import { readFileSync } from 'node:fs';
import { SERVICES } from '../../data/services.data';
import { SITE } from './site.config';

/** Pages can drop out of search when canonical addresses and the sitemap are on different domains. */
describe('Search engine files', () => {
  it('should list every page in the sitemap on the site domain', () => {
    const sitemap = readFileSync('public/sitemap.xml', 'utf8');
    const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
    const pages = [
      '/',
      '/services',
      '/contact-us',
      ...SERVICES.map((service) => `/services/${service.slug}`),
    ];

    expect(listed.sort()).toEqual(pages.map((page) => `${SITE.url}${page}`).sort());
  });

  it('should point robots.txt to the sitemap on the site domain', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toContain(
      `Sitemap: ${SITE.url}/sitemap.xml`,
    );
  });
});
