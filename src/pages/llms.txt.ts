// /llms.txt (https://llmstxt.org): a short Markdown map of the site for AI
// tools. Built from SITE and the page copy, like the pages themselves.
import type { APIRoute } from 'astro';
import { SITE, href } from '../site';
import { t } from '../i18n';

const abs = (path: string) => new URL(path, SITE.url).href;
const en = t.en;

const body = `# ${SITE.name}

> ${en.meta.description}

${en.hero.lead} ${en.hero.note}

- Free, with no ads and no subscription.
- No account and no servers: photos, outfits and the diary are stored only on the device, and the app sends nothing anywhere.
- Stats: times worn, cost per wear, pieces not worn in a month, and the colors you own compared with the colors you wear.
- Backup: export everything to a single .zip file and import it on another phone.
- Languages: English and Czech.
- Open source. Made by ${SITE.author.name} (${SITE.author.url}); clothing illustrations by ${SITE.illustrator.handle}.

## Pages

- [Home](${abs(href('en'))}): what the app does and how it works
- [Privacy policy](${abs(href('en', 'privacy'))}): what the app stores and where (nothing leaves the device)
- [Support](${abs(href('en', 'support'))}): contact and frequently asked questions
- [Czech version](${abs(href('cs'))}): the same pages in Czech, under /cs/

## Get the app

- [App Store (iPhone, iPad)](${SITE.appStore})
- [Google Play (Android)](${SITE.googlePlay})

## FAQ

${en.support.faq.map(([q, a]) => `- **${q}** ${a}`).join('\n')}

## Optional

- [Instagram](${SITE.instagram})
- [Source code on GitHub](${SITE.github})
- Contact: ${SITE.email}
`;

export const GET: APIRoute = () =>
  new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
