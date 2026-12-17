# A booking site and owner dashboard for a local electrician

**Live:** [bmahanelectric.com](https://www.bmahanelectric.com) · **Dashboard demo:** [bmahanelectric.com/admin/demo](https://www.bmahanelectric.com/admin/demo) (made-up data, no sign-in) · **Code:** private (client project) · **Skills proven:** Next.js, React, TypeScript, Tailwind CSS, PostgreSQL, SQL, authentication, Node.js, REST APIs, Vercel

## The story

**Context.** Mahan Electric is a locally owned residential electrician in the Greater Philadelphia area: panel upgrades, rewiring, EV chargers, remodels, lighting and troubleshooting. Trades businesses win work by phone, and the owner is on job sites all day. The site has two jobs: make it easy to request service, and make sure no request gets lost before the owner calls back.

**My role and constraints.** I built it end to end, from the first commit to launch, and worked with the owner on copy and branding. Constraints: a small-business budget (pay-per-use services, no paid CMS), one owner as the only admin, and real customer data that must never appear in a public demo.

**Key decisions.**
1. **Save the request before anything else.** A booking is written to Postgres (Neon) first, then the owner gets an email (Resend) and the customer gets a text (Twilio). If the database is down, the email still goes out. If the email fails, a Vercel Cron job sends it again from the saved row. The retry claims rows with `FOR UPDATE SKIP LOCKED`, so two runs never send the same lead twice.
2. **A rate limit that stores no IP addresses.** The booking route allows 3 requests per IP in 10 minutes. It stores a keyed HMAC of the IP, so the table cannot be turned back into addresses.
3. **Magic-link sign-in that email scanners cannot break.** The owner signs in with a one-time link (15 minutes, at most 3 per 15 minutes). The link opens a page with a **Sign in** button, so a mail scanner that opens links does not use up the token. Only SHA-256 hashes of tokens are stored, and a token is used in one SQL statement, so a double click cannot make two sessions. `ADMIN_EMAIL` takes a list, so a second admin is a setting, not a code change.
4. **Check the session where the data is.** The Next.js proxy only redirects visitors with no cookie. Every admin page and server action calls `requireOwner()`, which checks the session in the database.
5. **A dashboard for one person in a truck.** Requests show as cards with a tap-to-call button. Pipeline tabs (`New · Contacted · Scheduled · Done · Lost`) show counts and act as filters, the status menu saves as soon as it changes, and new leads carry an amber stripe from the truck decal. The database enforces the allowed statuses with a `CHECK` constraint.
6. **A public demo that cannot leak a customer.** Instead of a `DEMO_MODE` flag, which needs a second deployment and can point at the wrong database, the demo is a separate page that reads only a file of made-up requests (phone numbers in the 555-0100 to 555-0199 fiction range). A test fails if the demo pages ever use database code.
7. **One metrics function for real and demo data.** Requests per week, jobs won and requests by service come from one pure function, tested without a database and used by both the owner page and the demo.

**What went wrong.**
- **The app could not see its database.** The Vercel–Neon integration adds the connection name as a prefix, so the app got `DATABASE_URL_DATABASE_URL` and saw nothing. I found it in the preview, cleared the name, and documented the setting in the repo.
- **A flaky test.** The test files run in parallel against one test database, so a count test passed alone and failed in the full run. I changed the test to count only rows with a value no other test uses.
- **Filters that looked broken.** The first version applied filters only on a button click, and the first person to try it thought filtering did not work. Filters now apply as soon as a value changes, and the button stays only for browsers without JavaScript.

**Result.** The site launched in December 2026. Service requests are saved, the owner is notified, and the owner manages leads from `/admin` and agreed to use it every week. The demo shows the same dashboard with made-up data.

## The evidence

- 28 tests with `node:test`; 9 of them run against a separate Neon branch, never production (link works once under a double click, expired links fail, rate limits, status and note changes, counts)
- 4 SQL migrations with a small runner that applies each file once in a transaction
- Each feature shipped as its own pull request with a test plan (PRs #12 to #25)
- GitHub Actions CI runs `tsc`, ESLint, Prettier and all tests, including the database tests, on every pull request; deployed on Vercel

```mermaid
flowchart LR
  F[Booking form] --> A[/api/booking/]
  A -->|rate limit, validate| DB[(Neon Postgres)]
  DB --> R[Resend: email owner]
  R -->|fails| CR[Vercel Cron retry]
  CR --> R
  A --> T[Twilio: SMS to customer]
  O[Owner] -->|magic link| S[/admin/]
  S -->|requireOwner| DB
  D[Recruiter] --> DM[/admin/demo/] --> M[made-up data, no database]
```

**What I'd do next:** let customers attach photos (Vercel Blob), text the customer when a job is scheduled, and report leads per week and jobs won after the first full month.
