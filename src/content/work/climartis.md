---
order: 7
client: Soleco, a Climartis Group company
galleryTitle: "Inside the Soleco quote configurator"
title: A heat pump quote configurator that prices a full installation from an address
headlineMetric: Address in, live CHF price out
subtitle: Switzerland. Dec 2024 to Jun 2026
type: Configurator
stack:
  - Next.js 15
  - React 19
  - TypeScript
  - Tailwind CSS
  - next-intl (de-CH, fr-CH, en)
  - Google Maps JS API
  - Formik and Yup
  - SWR
  - HubSpot Forms
  - Google Sheets
  - OpenRouter (support chat)
  - Vercel
summary: >-
  The heat pump quote configurator Soleco, a Swiss installer in the Climartis Group, started with: an address in, a sized system and a live CHF price out, in three languages.
answer: >-
  For Soleco, a Swiss heat pump installer in the Climartis Group, I built the quote configurator the company started with and the logic behind it. A homeowner enters an address and a few facts about the building, and the tool sizes a heat pump, prices the full installation in CHF from the client's own pricing API, applies cantonal subsidies and offers financing. Each request goes to the sales team in HubSpot with a shareable offer page. The app runs in German, French and English and is still live at hex-calc.vercel.app.
seoTitle: "Heat pump quote configurator for Soleco, Switzerland | Usama Rehman"
description: >-
  The quoting logic behind a Swiss heat pump configurator: address to sized system, live CHF price, subsidies and financing, in three languages.
about:
  "@type": SoftwareApplication
  name: HEX heat pump quote configurator
  applicationCategory: BusinessApplication
  operatingSystem: Web
  inLanguage: [de-CH, fr-CH, en]
  url: https://hex-calc.vercel.app
mentions:
  "@type": Organization
  name: Soleco AG
  url: https://www.soleco.ch
  parentOrganization:
    "@type": Organization
    name: Climartis AG
    url: https://www.climartis.ch
cover: ../../assets/work/climartis/03-product-offer.png
coverAlt: Heat pump offer with the sized system and a CHF price for the full installation
coverCaption: The offer step · Prices in CHF
gallery:
  - image: ../../assets/work/climartis/03-product-offer.png
    alt: Heat pump offer with the sized system and a CHF price for the full installation
    caption: Sized system and installation price
  - image: ../../assets/work/climartis/04-financing-monthly.png
    alt: Monthly financing with Investerra, down payment, 120-month term and live rate
    caption: Monthly financing with Investerra
  - image: ../../assets/work/climartis/05-financing-one-time.png
    alt: One-time purchase option with the Protect annual service plan
    caption: One-time purchase with Protect
  - image: ../../assets/work/climartis/07-offer-dashboard.png
    alt: Shareable offer page that rebuilds the full heat pump offer
    caption: Shareable offer page
  - image: ../../assets/work/climartis/07-offer-dashboard-mobile.png
    alt: The shareable offer page on a phone
    caption: Offer page on a phone
  - image: ../../assets/work/climartis/09-payment-calculator.png
    alt: Standalone payment calculator in Swiss German with CHF amounts
    caption: Standalone payment calculator
  - image: ../../assets/work/climartis/10-address-mobile.png
    alt: Address step of the configurator on a phone
    caption: Address step on a phone
links:
  - { label: Open the app, href: "https://hex-calc.vercel.app" }
kind: configurator
updated: 2026-12-08
---

## What does the configurator do?

1. **Address.** Swiss address search on Google Maps.
2. **Building data.** The facts needed to size the system.
3. **Hot water.** Whether the heat pump also heats the water, and the boiler.
4. **Pump location.** Where the unit goes.
5. **Offer.** The sized heat pump with a CHF price from the client's pricing API and the cantonal subsidies that apply.
6. **Financing.** Monthly through Soleco's partner Investerra, or a one-time purchase with the "Protect" annual service plan.
7. **Lead.** The request goes to HubSpot for the sales team.
8. **Offer page.** A shareable link that rebuilds the whole offer, so the homeowner can come back to it or forward it.

## How do you put a live price on a marketing site?

- Prices come from the client's own pricing API on every change, so the site never shows a stale price list. A price change needs no website edit.
- The app is embedded in Soleco's Webflow site as an iframe locked to Soleco's domains with a CORS allowlist plus CSP `frame-ancestors`. It resizes itself to fit the host page.
- Every API key stays on the server, behind about 20 proxy routes.
- Soleco edited marketing copy and battery prices in a Google Sheet that fed the app, with no developer needed.

## What else was built?

A battery-storage calculator, the Protect landing page, a standalone payment calculator, and a support chatbot that calls five tools and asks the user to confirm before it acts.

## Where is it today?

The app is still running and open to the public at [hex-calc.vercel.app](https://hex-calc.vercel.app). Soleco has since rebranded, and its site now carries a redesigned calculator at [soleco.ch/rechner](https://www.soleco.ch/rechner). That new look is another team's work. What I built is the app Soleco started with and the logic behind a quote: sizing the system, pricing it live, applying subsidies and financing, and handing the request to sales. That logic is the part that took the engineering.
