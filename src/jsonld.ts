// Structured data (JSON-LD) for the home pages: what the app is, who made it,
// where to get it. Built from SITE and the page copy, so it never drifts from
// what the page says. Check it at https://validator.schema.org.
import { SITE, href, screenshot, type Lang } from './site';
import { t } from './i18n';

const abs = (path: string) => new URL(path, SITE.url).href;

export function homeJsonLd(lang: Lang) {
  const s = t[lang];
  const person = `${SITE.author.url}/#person`;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE.url}/#website`,
        url: abs('/'),
        name: SITE.name,
        inLanguage: ['en', 'cs'],
        publisher: { '@id': person },
      },
      {
        '@type': 'Person',
        '@id': person,
        name: SITE.author.name,
        url: SITE.author.url,
        sameAs: ['https://github.com/vaclavparma'],
      },
      {
        '@type': 'MobileApplication',
        '@id': `${SITE.url}/#app`,
        name: SITE.name,
        url: abs(href(lang)),
        description: s.meta.description,
        inLanguage: lang,
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'iOS, iPadOS, Android',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: lang === 'cs' ? 'CZK' : 'USD' },
        image: abs('/icon.png'),
        screenshot: (['outfit', 'wardrobe', 'diary', 'stats'] as const).map((shot) => abs(screenshot(lang, shot))),
        downloadUrl: [SITE.appStore, SITE.googlePlay],
        sameAs: [SITE.appStore, SITE.googlePlay, SITE.instagram, SITE.github],
        author: { '@id': person },
        publisher: { '@id': person },
      },
    ],
  };
  // `<` escaped so the JSON can never close the <script> it sits in
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
