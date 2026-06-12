// OfferForge demo data — two personas.
// Inputs (jd, resume) and outputs are from real, unedited DeepSeek V3 runs of the full app's prompt.
window.OFFERFORGE_DEMOS = {
  pm: {
    jd: `Senior Product Manager, Activation — Relay (Series B B2B workflow-analytics platform, remote)

Relay helps 4,000+ mid-market teams see and automate their operational workflows. We're hiring a Senior PM to own the activation and onboarding experience end-to-end.

What you'll do:
- Own the product roadmap for activation: define the strategy, write the narrative, ship the bets
- Work daily with a dedicated engineering pod; you write the specs, you run the trade-offs
- Make decisions with data: design experiments, instrument funnels, kill what doesn't work
- Talk to customers constantly — discovery is the core of this role
- Align sales, customer success, and engineering around a single activation strategy
- Contribute to packaging and pricing decisions as we evolve our self-serve motion

What we're looking for:
- 5+ years product management in B2B SaaS
- A track record of moving retention or activation metrics and proving it
- Experience running experimentation programs (A/B testing, feature flags)
- Comfort with ambiguity — you may be defining process where none exists
- Exceptional written communication; we run on written narratives
- Bonus: experience with usage-based pricing or PLG motions`,
    resume: `MORGAN HALE — Senior Product Manager
B2B SaaS · 7 years

PAYBRIDGE ANALYTICS (B2B analytics suite, 4,200 accounts) — Senior PM, 2021–present
- First PM hire; built the discovery and delivery process the now-5-PM team still runs
- Owned activation: lifted week-1 retention from 31% to 47% over 12 months
- Ran weekly triage with a 9-engineer pod; introduced one-page PRDs, cutting median spec-to-ship cycle from 6.5 weeks to 3
- Built the team's first experimentation pipeline (Amplitude + internal feature flags); ran 14 A/B tests in two quarters, shipped 5 wins worth +$640k ARR
- Interviewed 60+ users across 3 segments; findings killed a planned "AI insights" feature and redirected 2 quarters of capacity into workflow automations now used by 58% of accounts
- Led repackaging from per-seat to usage-based pricing; NRR rose from 96% to 112% in 3 quarters
- Aligned sales, CS, and engineering on one quarterly bet via a written narrative process modeled on Amazon-style 6-pagers
- Write the monthly product letter read by 1,800 customers; CS cites it as the top deflector of roadmap tickets

DATANEST (data-tools startup) — Product Manager, 2018–2021
- Shipped self-serve onboarding that took signup-to-first-value from 3 days to 40 minutes
- Ran pricing-page experiments that lifted trial-to-paid 22%

BS Computer Science, University of Washington`,
    out: {
      bullets: `- [Requirement: Own the product roadmap for activation] — As first PM hire at Paybridge Analytics, built the entire discovery and delivery process now used by a 5-PM team; defined and executed the activation roadmap that lifted week-1 retention from 31% to 47% over 12 months.
- [Requirement: Work daily with a dedicated engineering pod] — Ran weekly triage and daily stand-ups with a 9-engineer pod; introduced one-page PRDs that cut median spec-to-ship cycle from 6.5 weeks to 3 weeks.
- [Requirement: Make decisions with data] — Built Paybridge's first experimentation pipeline using Amplitude + internal feature flags; ran 14 A/B tests in two quarters, shipped 5 wins worth an incremental +$640k ARR.
- [Requirement: Talk to customers constantly] — Conducted 60+ user interviews across 3 customer segments; insights killed a planned "AI insights" feature and redirected 2 quarters of engineering capacity into workflow automations now used by 58% of accounts.
- [Requirement: Align sales, customer success, and engineering] — Aligned sales, CS, and engineering on a single quarterly bet using a written narrative process modeled on Amazon-style 6-pagers; wrote a monthly product letter read by 1,800 customers, cited by CS as the top deflector of roadmap-support tickets.
- [Requirement: Contribute to packaging and pricing decisions] — Led repackaging from per-seat to usage-based pricing at Paybridge; net revenue retention rose from 96% to 112% in 3 quarters.
- [Requirement: Track record of moving retention or activation metrics] — Drove week-1 retention from 31% to 47% (a 52% relative improvement) and NRR from 96% to 112%; at Datanest, shipped self-serve onboarding that collapsed signup-to-first-value from 3 days to 40 minutes.
- [Requirement: Experience running experimentation programs] — Designed, built, and operationalized Paybridge's full A/B testing and feature flag pipeline; 14 experiments executed in two quarters with rigorous instrumentation and kill decisions.
- [Requirement: Exceptional written communication] — Author of monthly product letter read by 1,800 customers; wrote and presented Amazon-style 6-pagers that aligned cross-functional teams on quarterly strategy; introduced one-page PRDs to replace verbose specs.
- [Requirement: Experience with usage-based pricing or PLG motions] — Led Paybridge's transition from per-seat to usage-based pricing directly tying pricing to product consumption; at Datanest, shipped a PLG self-serve onboarding flow that reduced time-to-value from 3 days to 40 minutes.`,
      cover: `Your strong activation metrics at Paybridge show you solve exactly what Relay needs: turning a good product into a habit. I lifted week-1 retention from 31% to 47% over 12 months by combining relentless customer discovery (60+ interviews that killed a feature and redirected capacity to workflow automations used by 58% of accounts) with rigorous experimentation (14 A/B tests, pipeline built from scratch in Amplitude). I also led a per-seat to usage-based pricing repackaging that pushed NRR from 96% to 112% — directly relevant as you evolve your self-serve motion.

I wrote the processes my 5-PM team still uses: one-page PRDs that cut spec-to-ship from 6.5 weeks to 3, and Amazon-style 6-pagers that aligned sales, CS, and engineering around a single quarterly bet. I live in the ambiguity of defining what doesn't yet exist.

I want to bring that same playbook to Relay's activation pod — and write the narrative that makes your next 4,000 teams successful from day one.

Happy to walk through how I'd tackle your current activation funnel in a 20-minute call.`,
      dm: `Hi [Name], I'm Morgan Hale — 7 years B2B PM, most recently at Paybridge Analytics where I lifted week-1 retention from 31% to 47% and led a per-seat to usage-based pricing repackaging that pushed NRR to 112%. I also built the team's experimentation pipeline from scratch (14 A/B tests, +$640k ARR). Your activation role at Relay is exactly where I'd apply that playbook. Open to a 20-min chat this week?`,
      interview: `1. **"Walk me through how you moved week-1 retention from 31% to 47% — what specific experiments and customer insights drove that?"** (STAR)
   - **Situation:** Week-1 retention was 31%, and we were losing users within days of signup.
   - **Task:** Lift activation and make the first week sticky.
   - **Action:** I interviewed 60+ users across 3 segments, which revealed they didn't need AI features — they needed faster workflow automations. I killed the AI insights feature, redirected 2 quarters of engineering capacity, and built a experimentation pipeline running 14 A/B tests in two quarters. I also introduced a one-page PRD process that cut spec-to-ship from 6.5 to 3 weeks.
   - **Result:** Week-1 retention rose to 47%, and the workflow automations we shipped are now used by 58% of accounts.

2. **"Tell me about a time you had to kill a feature you were excited about based on customer data."** (STAR)
   - **Situation:** We planned to build an "AI insights" feature that the executive team was excited about.
   - **Task:** Validate the investment with hard evidence.
   - **Action:** I interviewed 60+ users and analyzed usage data. The findings were clear: customers didn't trust AI outputs and instead wanted faster, simpler workflow automations. I wrote a 6-pager laying out the case to kill the feature and redirect capacity.
   - **Result:** The feature was killed. We shipped workflow automations now used by 58% of accounts, and week-1 retention jumped 16 percentage points.

3. **"How do you design an A/B test for an activation funnel — what metrics do you look at, and when do you decide to kill a test?"** (Technical)
   - **Answer:** Start by defining the single activation event — for Paybridge it was "run 3 workflows in the first week." I'd instrument the funnel from signup to that event in Amplitude, then test one variable at a time (copy, CTAs, friction points). I kill a test when the two-week data shows no statistical lift at 95% confidence or negative secondary metrics like support tickets. I'd rather lose a week experimenting than waste two months shipping a dud.

4. **"Your resume says you built the discovery and delivery process from scratch. How did you get buy-in from a skeptical engineering team?"** (Behavioral)
   - **Answer:** I didn't start with a mandate. I asked the 9 engineers: "What's the biggest waste of your time?" They said bloated specs and unclear priorities. I introduced one-page PRDs and ran weekly triage where they saw their feedback directly shape the roadmap. Within two sprints, they saw the spec-to-ship cycle drop from 6.5 to 3 weeks. Buy-in came from results, not authority.

5. **"How did you align sales, CS, and engineering around a single quarterly bet?"** (Cross-functional)
   - **Answer:** I wrote a 6-pager that laid out the problem, customer evidence, and a single bet for the quarter — usage-based pricing. I showed sales the NRR upside, CS the reduced churn risk, and engineering the scope (no new features, just repackaging). We debated it in a single 90-minute meeting, then committed as a team. NRR rose from 96% to 112% in 3 quarters.

6. **"You shifted Paybridge from per-seat to usage-based pricing. Walk me through the strategy and execution."** (Strategic)
   - **Answer:** We saw that low-usage accounts churned and high-usage accounts were under-monetized. I interviewed 20+ customers about pricing pain points, then modeled a usage-based tier that capped at certain consumption levels. We A/B tested the new pricing on new signups for two months. NRR jumped from 96% to 112% because high-usage accounts expanded naturally, and low-usage accounts paid only for what they used.

7. **"Give me an example of a written narrative you produced and how it drove a decision."** (Communication)
   - **Answer:** I wrote a 6-pager titled "Why We Should Kill the AI Insights Feature." It included customer quotes, usage data, and a capacity reallocation plan. I distributed it 48 hours before our cross-functional meeting. The team came in prepared, we debated for 60 minutes, and the CFO said, "This makes the case — let's do it." That decision saved us 2 quarters of engineering time and redirected it to the workflow automations that drove our biggest retention gains.`,
      gaps: `1. **Gap: No direct experience as a PM at a B2B workflow-analytics platform.**
   - **(a) Reframe:** Paybridge Analytics is a B2B analytics suite with 4,200 accounts — same customer type, same operational workflow focus. The job is "activation," and Morgan drove a 52% relative improvement in week-1 retention there. Frame the fit as "activation PM for an analytics product" rather than "analytics PM."
   - **(b) This week:** Download Relay's free trial or demo. Sign up, go through the activation flow as a user. Document the friction points and send a 1-page "Activation audit" to the hiring manager as a no-pitch value add.

2. **Gap: No mentioned experience with feature flags or experimentation at scale beyond a single team.**
   - **(a) Reframe:** Morgan built an experimentation pipeline from scratch (Amplitude + internal feature flags) and ran 14 A/B tests in two quarters. That's not just using feature flags — it's designing the system. Emphasize the "from zero to pipeline" narrative rather than volume.
   - **(b) This week:** Spin up LaunchDarkly's free tier and run a small personal project with a feature flag. Write a 1-pager titled "How I'd set up Relay's experimentation pipeline" with concrete tool recommendations and funnel instrumentation steps.

3. **Gap: No direct experience with packaging and pricing decisions at a company with self-serve motion.**
   - **(a) Reframe:** Morgan led Paybridge's transition from per-seat to usage-based pricing — that's exactly the pricing evolution Relay is undergoing. Frame it as "led the packaging strategy that moved NRR 16 points" rather than "worked on pricing." The self-serve motion at Datanest (signup-to-first-value from 3 days to 40 minutes) shows PLG comfort.
   - **(b) This week:** Research 3 B2B SaaS companies that successfully launched usage-based pricing (e.g., Snowflake, Datadog, Stripe). Write a 2-page comparison memo: "What Relay can learn from their activation pricing." Share it in the interview or with the hiring manager as a thinking sample.`
    }
  },
  eng: {
    jd: `Senior Frontend Engineer — Finch (Series B fintech, remote US)

Finch gives small businesses a real-time view of their cash flow. We're rebuilding our customer-facing dashboard and need a senior frontend engineer to own it.

What you'll do:
- Own the dashboard rebuild end-to-end: architecture, implementation, performance
- Set the bar for our design system and component library
- Drive performance optimization — Core Web Vitals are a product feature here
- Mentor two mid-level engineers
- Work with data-heavy UI: charts, tables, real-time updates

Requirements:
- 5+ years with React and TypeScript in production
- You've owned a design system or component library at scale
- Deep performance optimization experience (bundle, rendering, CWV)
- Experience with charting or data-visualization under load
- Clear written communication in a remote team
- Bonus: fintech or payments background`,
    resume: `LI WEI — Frontend Engineer
6 years · React / TypeScript

PAYFLOW (payments startup) — Senior Frontend Engineer, 2022–present
- Led migration of the merchant dashboard from Vue to React + TypeScript: 120k LOC, shipped incrementally over 9 months with zero rollback days
- Cut main bundle 38% (1.9MB → 1.2MB) via route-level code splitting and dependency audits; LCP improved 4.1s → 1.9s, INP under 200ms across the app
- Built the internal component library: 62 components, used by 4 product teams; wrote the contribution guide and review process
- Mentored 3 junior engineers; 2 promoted to mid-level within 18 months
- Drove adoption of visual regression testing (Chromatic), cutting UI-regression bugs ~70% quarter-over-quarter

DATAMINT (data tools) — Frontend Engineer, 2019–2022
- Built real-time trading charts with D3 + canvas rendering: 60fps pan/zoom with 50,000-point datasets
- Implemented WebSocket data layer with backpressure handling for live tick streams

BS Computer Science, Shanghai Jiao Tong University`,
    out: {
      bullets: `• [Requirement: Own the dashboard rebuild end-to-end: architecture, implementation, performance] — Led migration of the merchant dashboard from Vue to React + TypeScript: 120k lines of code, shipped incrementally over 9 months with zero rollback days, owning architecture, implementation, and performance from start to finish.
• [Requirement: Set the bar for our design system and component library] — Built the internal component library from scratch: 62 components adopted by 4 product teams; wrote the contribution guide and review process to enforce consistency and quality.
• [Requirement: Drive performance optimization — Core Web Vitals are a product feature here] — Cut main bundle 38% (1.9MB -> 1.2MB) via route-level code splitting and dependency audits; improved LCP from 4.1s to 1.9s and INP under 200ms across the entire app.
• [Requirement: Mentor two mid-level engineers] — Mentored 3 junior engineers; 2 promoted to mid-level within 18 months through structured code reviews, pairing sessions, and goal-setting.
• [Requirement: Experience with charting or data-visualization under load] — Built real-time trading charts with D3 + canvas rendering: 60fps pan/zoom while visualizing datasets of 50,000+ points under live market conditions.
• [Requirement: Experience with data-heavy UI: charts, tables, real-time updates] — Implemented WebSocket data layer with backpressure handling for live tick streams, maintaining UI responsiveness during high-frequency data updates.
• [Requirement: Clear written communication in a remote team] — Drove adoption of visual regression testing (Chromatic) across the team; wrote documentation and runbooks that cut UI-regression bugs ~70% quarter-over-quarter, enabling async reviews.
• [Requirement: 5+ years with React and TypeScript in production] — 6 years of frontend experience: 4+ years deep React + TypeScript in production at Payflow and Datamint, including full-stack ownership of complex dashboards.`,
      cover: `Finch is rebuilding its customer dashboard for small businesses that need real-time cash flow clarity — and that is exactly the kind of product challenge I’ve been solving for the last six years.

At Payflow, I led the migration of a merchant dashboard from Vue to React + TypeScript: 120,000 lines of code shipped incrementally over nine months with zero rollback days. I didn’t just wire up components — I owned the architecture, cut the main bundle 38% (LCP from 4.1s to 1.9s), and built the design system that four product teams still rely on. For data-heavy interfaces, I built real-time trading charts at Datamint that hit 60fps with 50,000-point datasets, backed by a WebSocket layer with backpressure handling — exactly the kind of performance requirement you listed.

I also have direct experience mentoring engineers: two of my three mentees were promoted to mid-level within 18 months, and I’m comfortable leading by writing clear specs, running async code reviews, and pairing on hard problems.

Finch’s mission — giving small business owners clarity on their cash flow — is one I care about deeply. I’d bring both the technical chops and the ownership mindset to own your dashboard rebuild end-to-end. I’d love to talk about how I can make that happen.`,
      dm: `Hi [Hiring Manager],

I’ve been following Finch’s dashboard rebuild — sounds like a great fit for my background. At Payflow, I led a 120k LOC migration to React + TypeScript (zero rollbacks), cut bundle size 38%, and built a component library used by 4 teams. I also built real-time trading charts at 60fps with 50k-point datasets. Happy to share more detail or hop on a quick call if this aligns with what you need. Thanks!`,
      interview: `1. "Walk me through how you approached the dashboard migration at Payflow — how did you scope it, and how did you ensure zero rollbacks?"
   I started by auditing the existing Vue codebase and mapping dependencies, then built a side-by-side routing layer so we could ship new React pages incrementally. Every migration PR included a comparison of bundle size and LCP impact. We had feature flags per merchant cohort, and I wrote automated smoke tests covering the top 20 user flows to catch regressions before they hit production.

2. "You mention cutting the main bundle 38%. Which techniques had the biggest impact, and how did you measure them?"
   Route-level code splitting gave us the biggest win — each merchant dashboard section (orders, payouts, analytics) became a separate chunk. I also audited every third-party dependency, removing unused library sub-modules and replacing heavy packages (e.g., moment.js -> date-fns). I measured LCP and INP using Lighthouse CI in the PR pipeline, and we tracked Web Vitals via RUM daily.

3. "Tell me about a time you mentored someone who was struggling. What did you do?"
   A junior engineer on my team was consistently behind on code reviews and hesitant to push changes. I scheduled 30-minute pairing sessions twice a week, walking through my code review thought process and giving them low-risk tickets to own. After three months they were confidently shipping features independently, and they were promoted within 18 months.

4. "How did you handle real-time data at Datamint, especially with 50k-point chart datasets?"
   I used D3 for chart geometry but rendered to a canvas layer instead of SVG to avoid DOM overhead. For data flow, I built a WebSocket layer with a configurable backpressure buffer: if the client couldn't process ticks fast enough, we throttled to the last known good frame. I profiled with Chrome DevTools to confirm 60fps during peak market volatility.

5. "Our design system needs to be used by multiple product teams. How would you get them to adopt it consistently?"
   At Payflow, I made the library self-documenting via Storybook and wrote a contribution guide that included a checklist for new components (accessibility, performance, theming). I also set up Chromatic visual regression tests so teams could see exactly what changed. Adoption came from making it faster to use the library than to roll your own — and from having a clear review process for additions.

6. "You're joining a remote team. How do you ensure clear communication on a complex rebuild?"
   I write RFCs for major architectural decisions and keep them in a shared repo for async review. We used weekly written status updates (not standups) at Payflow, and I'd pair that with Loom videos for UI demos. I also set up automated Lighthouse CI reports on every PR so that performance discussions were data-driven, not opinion-based.

7. "What's the hardest performance problem you've debugged in production, and how did you solve it?"
   On the trading dashboard, we had a bug where LCP would spike to 8+ seconds after 20 minutes of market data. I used Chrome DevTools performance recordings and found a WebSocket memory leak: unused tick data was piling up in a closure. I added a ring buffer pattern to discard old ticks and set up a memory profiler in our CI to catch regressions. LCP went back under 2 seconds.`,
      gaps: `1. **No explicit experience with Core Web Vitals as a product feature (CWV instrumentation, regression infrastructure).** The candidate has improved LCP and INP but never owned CWV as a metric-driven process.
   - *Reframe:* Frame the Payflow work as CWV-adjacent: you measured and improved LCP/INP with Lighthouse CI, which is the same toolset used for CWV. Emphasize you set up performance budgets and blocked PRs that regressed metrics.
   - *This week:* Run a free Lighthouse report on Finch's public-facing site (if available). Identify the top CWV issue, write a one-pager with a proposed fix, and mention it in your interview.

2. **No design system experience at "scale" (multi-team, multi-product, with theming/variant system).** The candidate built 62 components used by 4 teams but has not described dark mode, semantic tokens, or cross-product theming.
   - *Reframe:* Frame the Payflow library as being used across 4 product teams — that is scale inside a Series B company. Highlight the contribution guide and review process as governance mechanisms that scale.
   - *This week:* Review the open-source Reach UI or Radix Primer design system. Write a half-page RFC on how you'd add a theming layer to the current Finch component library. Even if you don't share it, you'll be able to speak fluently on the topic in your interview.

3. **No fintech or payments background at a consumer-facing company.** The candidate worked at a payments startup (Payflow) but on the merchant dashboard, not on direct consumer-facing cash flow products.
   - *Reframe:* Payflow is a fintech/payments company — you built a merchant-facing dashboard that required handling transactional data, real-time balances, and error states. Emphasize that your work directly served small businesses, which is the same user as Finch's target.
   - *This week:* Sign up for a free trial of Finch's API. Build a small demo dashboard (even a local React app) that pulls their sandbox data and displays it. This proves interest and gives you concrete talking points about their product.`
    }
  }
};
