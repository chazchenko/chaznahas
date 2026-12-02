import { items } from "../lib/work.mjs";

/* llms.txt (https://llmstxt.org): a plain-Markdown summary of the site for AI assistants.
   Case studies come from src/lib/work.mjs, so new ones appear here automatically. */
const SITE = "https://www.chaznahas.com";

export function GET() {
  const work = items.map(w => `- [${w.client} (${w.sector})](${SITE}/work/${w.id}/): ${w.summary}`).join("\n");

  const body = `# Chaz Nahas

> Growth marketing strategist with 16+ years building growth engines for subscription, lead-gen and B2B brands. Works hands-on across paid acquisition, conversion and AI automation, and has contributed to £50M+ in revenue across 14 markets. Based in Dubai, working worldwide.

Chaz runs paid media, landing pages, CRO and AI automation himself, with no hand-offs to junior account managers. He has led growth at VivaStreet (14 markets), managed £500K a month in media at OnlyFans, co-founded a DTC subscription brand, and runs Klientscale, his own performance agency.

## Services

- Attract: paid social (Meta, TikTok, LinkedIn), paid search (Google and Microsoft Ads) and lead generation.
- Convert: conversion-first website development, landing pages and quiz funnels, and CRO.
- Close: AI automation inside the CRM: an AI sales agent, AI nurturing and AI reactivation.

## Case studies

${work}

## Experience

- Traininpink (2026): Head of Growth & Go-to-Market. Subscription fitness app; 3.1:1 LTV to CAC on paid acquisition.
- Sunswap (2024–2026): Senior Growth Marketing Consultant. B2B cleantech; £10.1M pipeline and £5.6M closed revenue.
- Klientscale (2023–now): Founder & Marketing Director. Performance lead generation for medical and dental tourism; 1,000+ leads a month.
- Investors.club (2020–2023): Head of Growth. Marketplace for buying and selling online businesses; $30M in completed deals.
- OnlyFans (2020–2022): Head of Performance Marketing. £500K monthly US media budget.
- VivaStreet (2019–2020): Head of Growth, Europe & LATAM. Classified marketplaces in 14 countries; £3.3M EBITDA a year.
- Earlier: Upgrayde (co-founder, DTC electronics), Lead Trade, AJ Bell Media, MVF Global.

## Contact

- [Book a 30-minute strategy call](https://cal.com/chaz-nahas/30min)
- [Homepage](${SITE}/)
- [LinkedIn](https://www.linkedin.com/in/chaznahas)
- [X](https://x.com/ChazNahas)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
