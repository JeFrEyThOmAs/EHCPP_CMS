# EHCPP Content Studio (Part 1 — Sanity CMS)

Sanity v6 Content Management System for the **Eastern Himalayan Center for Public Policy ([ehcpp.co.in](https://www.ehcpp.co.in/))**.

- **Project ID:** `x2tb15sk`
- **Dataset:** `production`

---

## Content Architecture

### 1. Singletons (Pages & Global Configuration)
Managed at the top of the Sanity Studio sidebar with fixed document IDs (`homePage`, `aboutPage`, `siteSettings`) and protected against accidental deletion/duplication:
- **Home Page (`homePage`)** — Hero banner, optional announcement bar, spotlight dialogue/event, featured *Eastern Himalayan Insights*, featured publications, and core pillars.
- **About EHCPP (`aboutPage`)** — Institutional story, mission, vision, and guiding principles.
- **Site Settings & Contact (`siteSettings`)** — Branding, logo, Kalimpong contact info (`info@ehcpp.co.in`, `+91 81013 91616`), social links, and default SEO.

### 2. Editorial, Research & Institutional Collections
- **Eastern Himalayan Insights (`insight`)** — Articles, commentaries, and dispatches with rich Portable Text, policy callout boxes, inline images, reading time, primary/co-authors, and topic tags.
- **Publications & Policy Briefs (`publication`)** — Policy briefs, working papers, special reports, downloadable PDF files, executive summaries, key recommendations, and academic citations.
- **Institutional Initiatives (`initiative`)** — Ongoing programs and research labs linked to leads, partners, publications, and events.
- **Research Pillars & Topics (`category`)** — Core thematic pillars (*Geopolitics & Mountain Statecraft*, *Ecological Stewardship*, *Socioeconomic Resilience*, *Governance & Institutions*).
- **Events & Policy Dialogues (`event`)** — Flagship convenings (such as *The Eastern Himalayan Dialogue*), session agendas, speakers, co-conveners, RSVP links, YouTube/Vimeo recordings, and photo galleries.
- **Institutional Partners (`partner`)** — Collaborating organizations (e.g., *Chintan Research Foundation*).
- **Team, Fellows & Board (`teamMember`)** — Leadership, researchers, visiting scholars, and advisory board members sorted by display order.
- **Authors & Contributors (`author`)** — Internal and guest contributors to EHCPP publications and insights.

---

## Quick Start Commands

Run all commands from inside `studio-ehcpp/`:

```bash
cd studio-ehcpp

# 1. Start Sanity Studio locally at http://localhost:3333
npm run dev

# 2. Seed initial EHCPP pillars, settings, and flagship sample entries (idempotent)
npm run seed

# 3. Type-check schemas and build production Studio bundle
npm run typecheck
npm run build

# 4. Deploy live Sanity Studio (*.sanity.studio)
npm run deploy
```

---

## Ready for Part 2 (Connecting `ehcpp.co.in` Frontend)
Pre-written GROQ queries for every page and collection are ready in [`queries/ehcppQueries.ts`](./queries/ehcppQueries.ts).
