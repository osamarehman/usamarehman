---
title: "PerfectGym API: what you can build on it"
description: "What the PerfectGym API lets a gym build, from two live portals that mirror 42,000 members and 85,000 contracts from PerfectGym, plus Trainerize and Stripe."
pubDate: 2026-12-30
tags: ["Member portals", "Integrations"]
related: ["transformula", "chasingbetter-plus"]
faq: true
service: member-portals
shortAnswer: "Yes. The PerfectGym API lets other software read and write your data, so you can build a portal, coach tools and automations on top. My two live portals mirror 42,000 members and 85,000 contracts from PerfectGym, read-only. PerfectGym stays the billing system, with Trainerize and Stripe alongside."
---

Yes, you can build your own [member portal on top of PerfectGym](/services/member-portals), plus coach tools and automations, and keep PerfectGym as the billing system. The portals I built for Transformula and Chasing Better 247 in Perth mirror 42,000 members and 85,000 contracts from PerfectGym. Coaching data comes from Trainerize and payments from Stripe. Members and coaches work in the portal. PerfectGym keeps doing what it does well.

## What is the PerfectGym API?

The PerfectGym API lets other software read and write data in your PerfectGym system. You use it to connect PerfectGym with your own tools, like a website, an app or a reporting tool, so nobody copies data by hand. Each company has its own API reference on its own PerfectGym address. Like any fitness management API, it's only as useful as what you build on it.

Every detail in this section comes from PerfectGym's own help centre, read on 30 Dec 2026. Most results for "perfectgym api" are documentation like this. Here's what it says, and what it means for you when you build on it.

**Versions.** The [Perfect Gym API](https://help.perfectgym.com/hc/en-001/articles/39315885745937-Perfect-Gym-API) is on v2, which has versions: v2.0, v2.1, and the examples use v2.2. PerfectGym recommends the newest.

**Access.** The [authentication guide](https://help.perfectgym.com/hc/en-001/articles/39318920259729-API-Authentication) has three steps:

1. Create an employee account with API permissions.
2. Create an API client in the admin, under PGM, Settings, API clients.
3. Get a Client ID and a Client Secret.

The secret is shown once. PerfectGym warns never to put it in website scripts or mobile app code. Every request runs on behalf of the employee who created the client.

For you as the owner, that comes down to one thing. The secret belongs on a server. So a portal or an app needs a back end between your members and PerfectGym. Members talk to the back end. Only the back end talks to PerfectGym.

**Limits.** Most endpoints [return up to 500 records per request](https://help.perfectgym.com/hc/en-001/articles/53217583817489-API-maximum-number-of-records-per-request). The Members endpoint returns at most 100, and ClassBookings 1,000. You page through the rest.

**New data.** There are [two ways to get only new data](https://help.perfectgym.com/hc/en-001/articles/39319149452817-How-to-get-only-new-data-from-API): polling, filtered on the Version property, or webhooks. [Webhooks](https://help.perfectgym.com/hc/en-001/articles/39316107659665-How-to-use-and-set-up-Webhooks) cover events such as ClassesBooked, ContractCreated, ContractPaymentDone, UserModified and UserCardScanned, and arrive within a few seconds. They have to be switched on for your company by the PerfectGym team, so ask early.

**The newer platform.** Sport Alliance's developer portal documents a [PerfectGym Next Open API](https://developer.sportalliance.com/apis/perfectgym/openapi/general-information), with customers, contracts and more, an x-api-key per studio issued when a studio owner requests an integration, and a default rate limit of 1,000 requests per minute per endpoint per key. Which API you get depends on which PerfectGym your gym runs.

## What can you build on top of PerfectGym?

You can build the parts PerfectGym doesn't give you: a portal for members, tools for coaches, a view for the owner, and the automations between them. For Transformula and Chasing Better 247, a coaching business and a gym group in Perth, Australia, I built member portals that mirror 42,000 members and 85,000 contracts from PerfectGym. PerfectGym stays the billing system.

I've worked with them since Dec 2025. It started on one Upwork contract, and they kept me on under a direct agreement.

In the portal, members:

- track their weight
- see their meal plans
- check leaderboards and their progress
- go through a save flow before they cancel

<figure>
  <a href="/blog/perfectgym-api/weight-demo.webp"><img src="/blog/perfectgym-api/weight-demo.webp" width="1568" height="765" loading="lazy" decoding="async" alt="Client portal showing a member's weight progress chart and summary tiles"></a>
  <figcaption>Client portal, My Weight · Demo data</figcaption>
</figure>

Admins see each member's detail, set points rules and read a member journey log. So staff see a member's history in one place.

<figure class="is-phone">
  <a href="/blog/perfectgym-api/cancel-save-flow.webp"><img src="/blog/perfectgym-api/cancel-save-flow.webp" width="640" height="1532" loading="lazy" decoding="async" alt="Mobile cancellation save screen showing a member's lifetime savings before they cancel"></a>
  <figcaption>Cancellation save flow · Test data</figcaption>
</figure>

Behind the portal sits the coach platform. Coaches get:

- a daily check-in queue
- each client's profile with a weight chart
- meal plans with a recipe picker, a grocery list and a PDF
- a food diary that clients fill in from the client portal

The owner gets an overview: active, new and lost clients, and the check-in rate per coach.

At launch, 7,564 training-app accounts were created, each with a program. The full story is in the [Transformula case study](/work/transformula). I also built a lead-management system for personal-training gyms on the same work: 4 gyms, 162 leads routed.

For the developer reading this: the coach platform is a Bun, Hono and PostgreSQL API with a TanStack front end, on Transformula's own server.

## Should the portal write back to PerfectGym, or only read?

Start read-only. The coach platform I built reads the business's production database and Trainerize read-only and never writes to them. PerfectGym stays the billing system, and the portal works from a mirror of what it needs.

The API can write. That doesn't mean your portal should.

Read-only keeps billing and contracts in one place. There's one answer to what a member owes, and it lives in PerfectGym. Your staff keep handling contracts where they already do.

It also caps the damage of a bug. Every app has bugs at some point. If the portal only reads, a bug in it can show the wrong number on a screen. It can't change a member's contract.

And remember that every request runs on behalf of the employee who created the API client. Anything a portal writes would be done in that employee's name.

That's why I treat read-only as the safe default for any PerfectGym integration. If you need a write later, add it as one narrow action you can test on its own, not as a general two-way sync.

## What about Trainerize and Stripe?

Most gyms run on three systems: one for members and billing, one for coaching and one for payments. Here that's PerfectGym, Trainerize and Stripe. The portal reads across them, so members and coaches don't have to jump between apps.

The coach platform pulls each client's training program and logged sets from Trainerize, read-only.

If you're checking the Trainerize API too, here's what Trainerize's own [help article on API and webhooks](https://help.trainerize.com/hc/en-us/articles/37082084919060-Using-API-and-Webhooks-With-ABC-Trainerize) says, read on 30 Dec 2026:

- API access comes with the Studio and Enterprise plans, or through the FitMetrics add-on.
- Requests can reach data from up to 180 days in the past.
- Usage is limited to 250,000 calls a month and 1,000 requests a minute per Group API token.
- Webhooks, for example a workout completed or a new client added, need Studio or Enterprise.
- Trainerize's own support doesn't build or troubleshoot custom API calls. It points you to a developer.

My view on the 180 days: if you want history further back than that, keep your own copy. The API won't give it to you later.

Stripe holds the payments. Where it matters most is the next question.

## What happens when a member's payment fails?

A failed payment touches more than one system. The money is in Stripe and the training is in Trainerize. For this client, failed-payment handling runs across both: 38 of 47 episodes resolved automatically, rolled out in 8 days.

Without that link, someone has to check Stripe, then check Trainerize, then follow up by hand. That's the kind of job that slips in a busy week.

## Can the API replace our n8n workflows and spreadsheets?

Yes, for most of the work that runs on a schedule or on an event. For this client I replaced four n8n workflows with coded services, and the spreadsheets went into the same platform. Weekly client check-ins alone: 2,047 messages sent across 508 daily job runs, no failures.

The PerfectGym API suits code well. Paging through members 100 at a time, filtering on the Version property, keeping the secret on a server. Those are things a small service does every day without anyone watching it.

I compared the two approaches in [n8n vs Claude Code](/blog/n8n-vs-claude-code). If you already run workflows you'd like off n8n, here's how I [replace n8n with code](/services/replace-n8n-with-code).

## Can a gym have its own branded member app?

Yes. ChasingBetter asked for a member app under its own brand. CB+ 2.0 is in build and grows out of the same coach platform.

It's in build, so there are no results to share yet. You can follow it on the [ChasingBetter Plus page](/work/chasingbetter-plus).

Any member app on PerfectGym needs a back end between members and PerfectGym, because the API secret can't sit in the app code. CB+ starts from a platform that already runs, not from a blank project.

## When should you not build on the API?

If a cheap off-the-shelf tool already does the job, buy the tool. I'll tell you that on the first call.

The same goes for PerfectGym itself. If PerfectGym's own member app covers what your members need, use it. A custom portal makes sense when your members or coaches need something it doesn't do.

And check your Trainerize plan before you plan anything around it. On Trainerize Pro without API access, Trainerize points to Zapier, per the same help article.

A custom build is worth it when your gym software API is the only way to get the app, the coach tools or the automation you need.

## What does it cost to build a portal on PerfectGym?

The same two plans as everything I build: $999 setup and then $149 a month on Managed, or $5,999 once on the Own server plan. Both plans are set up and running within 30 days.

**Managed: $999 setup, then $149 a month.** The server is included. I host it and run it. The code stays with me. If you leave, you get a full export of your data.

**Own server: $5,999 once.** You own the app, the code and the server in your own cloud account. You pay the hosting provider directly. The first 3 months of care are included, then care is optional at $149 a month. The [Own server plan](/services/your-own-server) page has the details.

On both plans, importing your data from the tools you use now is free. AI usage is billed by the AI provider. Any PerfectGym or Trainerize plan fees are theirs, not part of this price.

More on portals is on the [member portal page](/services/member-portals).

<aside class="blog-inline-cta"><p>Tell me what PerfectGym doesn't give your members today and I'll tell you what I'd build on the API.</p><a href="/?from=blog/perfectgym-api#contact">Start a project ↗</a></aside>
