---
order: 8
client: ClientSpring
galleryTitle: "Inside the ClientSpring app"
title: A Claude app that turns one interview into a full sales system
headlineMetric: 600+ automated tests
subtitle: Dec 2025 to Oct 2026
type: AI application
stack:
  - Next.js 16
  - React 19
  - TypeScript
  - Tailwind CSS 4
  - Anthropic Claude SDK
  - Supabase (Auth, Postgres, Edge Functions)
  - Google Drive and Docs APIs
  - Gotenberg
  - n8n webhooks
  - Jest
  - Claude Opus 5.5
  - Vercel and Supabase (client's accounts)
summary: >-
  An AI client-acquisition app on Claude that interviews coaches stage by stage and writes their offer, sales page, emails and upsells. Covered by 600+ automated tests.
answer: >-
  ClientSpring is an AI client-acquisition app for coaches, consultants and agencies, in production at clientspring.ai. I built it from zero on Claude Opus 5.5: the app interviews the owner through a staged conversation, then writes a low-ticket "Impulse Offer", its sales page, a three-email follow-up sequence and two upsells, and saves each one as a formatted Google Doc in a Drive folder shared with the user. It runs on Next.js 16, React 19, Supabase, the Anthropic SDK and the Google Drive and Docs APIs, deployed on the client's own Vercel and Supabase accounts.
seoTitle: "Claude API app that builds sales systems: ClientSpring | Usama Rehman"
description: >-
  A Claude app that interviews coaches stage by stage, then writes their offer, sales page, emails and upsells as Google Docs. Next.js, Supabase, Claude.
about:
  "@type": SoftwareApplication
  name: ClientSpring
  applicationCategory: BusinessApplication
  operatingSystem: Web
  url: https://clientspring.ai
metrics:
  - { label: Automated tests, value: "600+" }
cover: ../../assets/work/clientspring/05-impulse-offer-welcome.png
coverAlt: ClientSpring Impulse Offer chat with the seven-stage tracker from Discovery to Confirm
coverCaption: Impulse Offer chat · Made-up persona
gallery:
  - image: ../../assets/work/clientspring/05-impulse-offer-welcome.png
    alt: ClientSpring Impulse Offer chat with the seven-stage tracker from Discovery to Confirm
    caption: Impulse Offer, stage 1 of 7
  - image: ../../assets/work/clientspring/06-ai-streaming-response.png
    alt: Claude Opus 5.5 reply streaming live in ClientSpring with a "Thought for" indicator
    caption: Live streaming reply · Made-up persona
  - image: ../../assets/work/clientspring/08-chat-mobile.png
    alt: ClientSpring chat on a phone with a collapsible stage tracker
    caption: The chat on a phone · Made-up persona
  - image: ../../assets/work/clientspring/09-silent-sales-framework.png
    alt: Silent Sales Machine framework planning a three-email post-purchase sequence
    caption: Silent Sales Machine, stage 1 of 4
  - image: ../../assets/work/clientspring/10-backend-engine-framework.png
    alt: Backend Engine framework designing two upsells and a core-service strategy
    caption: Backend Engine, stage 1 of 5
  - image: ../../assets/work/clientspring/03-dashboard-getting-started.png
    alt: ClientSpring member dashboard with four onboarding steps from Getting Started to Go Live
    caption: Member dashboard
links:
  - { label: Visit clientspring.ai, href: "https://clientspring.ai" }
kind: editor
updated: 2026-12-08
---

## What did ClientSpring need?

ClientSpring was a new product, not a replacement for an old tool or process: I built the app from zero. Coaches and consultants needed what a strategist would produce for them (an entry offer, its sales page, follow-up emails and upsells) without booking that strategist. The answers had to be collected once and reused across every asset.

## How does the Claude conversation work?

1. **Three frameworks, one memory.** Impulse Offer has 7 stages: Discovery, Objectives, Your Edge, Your Offer, Sales Inputs, Review and Confirm. Silent Sales Machine has 4 and Backend Engine has 5. Each later framework inherits the answers already given, so it never asks again.
2. **Prompts as Markdown.** Playbooks of several thousand lines are split at `# STAGE N` markers. Each turn sends only the current stage, the variables collected so far and the completion rules. That keeps token use low, and non-engineers can edit the prompts.
3. **Streaming you can watch.** A custom server-sent-event protocol drives a "Thought for Xs" indicator, live token streaming and a stop button.
4. **Knowing when a stage is done.** The model can emit an explicit completion marker. When it does not, the app pulls the answers out of the conversation with about 100 phrasing rules and moves on once 80% of the required fields are filled.
5. **Answers as buttons.** When Claude offers choices, they render as clickable chips. The layout works on a phone, with a slide-in stage tracker.

Claude also runs the deal-sourcing searches in [LunoMotion](/work/lunomotion).

## What does the user get at the end?

- Long-form copy, written in parallel when a framework completes. It is converted from Markdown into native Google Docs with real headings, lists and bold, saved in a folder per client, framework and date, and shared with the user automatically.
- A "My Results" library and PDF export through Gotenberg.
- Approved campaigns handed to n8n by webhook for the automation that follows.
- Jest unit tests on the stage logic, plus end-to-end runs against the live chat API and the Drive output.

ClientSpring is live and used by the public at [clientspring.ai](https://clientspring.ai), running on the client's own Vercel and Supabase accounts. The client owns the whole system.
