---
order: 2
client: Transformula and Chasing Better 247
challengeTitle: "Why did coaching outgrow n8n and spreadsheets?"
architectureTitle: "What the coach platform gives coaches, owners and clients"
outcomeTitle: "2,047 check-in messages sent, 38 of 47 failed payments resolved automatically"
galleryTitle: "Inside the coach platform"
organizations:
  - Transformula
  - Chasing Better 247
title: Coach platform for a coaching business and its gyms
headlineMetric: In daily use by Transformula's coaches. 42,000 members mirrored
subtitle: Coaching business and gym group, Perth, Australia. Dec 2025 to present
type: Coach platform and automation
stack: [Bun, Hono, PostgreSQL, TanStack, Stripe, Trainerize]
summary: >-
  I replaced n8n workflows and spreadsheets with one platform for Transformula and Chasing Better 247 in Perth. Transformula's coaches use it every day. It started as one Upwork contract and continues under a direct agreement.
seoTitle: "Coach platform replacing n8n: Transformula | Usama Rehman"
description: >-
  One platform in place of n8n workflows and spreadsheets, used daily by Transformula's coaches. 42,000 members and 85,000 contracts mirrored.
challenge: >-
  Coaching ran on n8n workflows and spreadsheets. Member data sat in the billing system, programs sat in the training app and payments sat in Stripe.
architecture: >-
  A Bun, Hono and PostgreSQL API with a TanStack front end. Coaches get a check-in queue, client profiles, meal plans, a content builder and a read-only Trainerize sync. Owners get dashboards and a funnel tracker. Clients get a portal with a food diary. Member portals mirror the billing system, and coded jobs handle check-ins and failed payments across Stripe and the training app.
outcome: >-
  Transformula's coaches use the platform every day. 7,564 training-app accounts were created at launch, each with a program. Weekly check-ins have sent 2,047 messages across 508 daily job runs with no failures. Failed-payment handling resolved 38 of 47 episodes automatically and rolled out in 8 days.
metrics:
  - { label: Members mirrored, value: "42,000" }
  - { label: Contracts mirrored, value: "85,000" }
  - { label: Accounts at launch, value: "7,564" }
  - { label: Daily job runs, no failures, value: "508" }
  - { label: Failed payments resolved, value: 38 of 47 }
  - { label: Payment handling rolled out in, value: 8 days }
cover: ../../assets/work/transformula/02-client-portal-weight-demo.jpg
coverAlt: Transformula client portal weight progress chart with demo data
coverCaption: Transformula client portal · Demo data
gallery:
  - image: ../../assets/work/transformula/02-client-portal-weight-demo.jpg
    alt: Client portal showing weight progress and summary tiles
    caption: Client portal, My Weight · Demo data
  - image: ../../assets/work/transformula/03-client-portal-meal-plan-demo.jpg
    alt: Client portal showing macro goals and two meals
    caption: Client portal, My Meal Plans · Demo data
  - image: ../../assets/work/transformula/05-app-health.jpg
    alt: Application health dashboard with request, error and session tiles
    caption: App health monitoring
  - image: ../../assets/work/chasing-better/01-club-home.png
    alt: Mobile club home with Bronze status and progress to Silver
    caption: Chasing Better 247 club home · Test data
  - image: ../../assets/work/chasing-better/02-leaderboards.png
    alt: Mobile leaderboards with League, Hall of Fame and Friends tabs
    caption: Member leaderboards · Test data
  - image: ../../assets/work/chasing-better/03-progress-home-demo.png
    alt: Mobile progress home with weight, macros and steps
    caption: Member progress home · Test data
  - image: ../../assets/work/chasing-better/04-weight-trend-demo.png
    alt: Mobile bodyweight trend chart and weekly statistics
    caption: Member weight trends · Test data
  - image: ../../assets/work/chasing-better/05-cancel-save-flow.png
    alt: Mobile cancellation save screen showing lifetime savings
    caption: Cancellation save flow · Test data
  - image: ../../assets/work/chasing-better/06-admin-member-detail.png
    alt: Admin member detail panel for points and league score
    caption: Admin member detail · Test data
  - image: ../../assets/work/chasing-better/07-admin-points-rules.png
    alt: Admin page for points earning rules and caps
    caption: Admin points and rules · Test data
  - image: ../../assets/work/chasing-better/08-admin-member-journey-log.png
    alt: Admin logs with a member journey timeline
    caption: Member journey log · Test data
kind: portal
featured: true
updated: 2026-12-08
---

## Lead management for personal-training gyms

Part of the same engagement, I also built a lead-management system for personal-training gyms. It runs for 4 gyms and has routed 162 leads.
