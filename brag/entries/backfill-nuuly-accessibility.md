---
type: brag-entry
period_start: 2025-09
period_end: 2025-12
items: 1
status: curated
generator: backfill (from memory, 2026-11-15)
---

# Backfill: Nuuly

## Nuuly, Software Engineer (CX Web)

### Built automated accessibility testing and a compliance dashboard that took the subscriber web app from several hundred WCAG violations to 2.2 AA compliance
- Origin: Started on my own initiative as a dev tool for finding accessibility shortfalls; the company then adopted it as the system of record for its legal compliance effort.
- What I built: Created the Playwright + axe-core scanner and the dashboard tracking violations and compliance progress over time; a scheduled cron job publishes results to a repo the legal team pulls from, and the same scan runs in CI to block major accessibility regressions.
- Scope: Built the original tool myself, then extended it with one other engineer. Together we broke several hundred violations down into tickets and drove remediation.
- Impact: Reached WCAG 2.2 AA compliance across the app (Sep to Dec 2025), with ongoing compliance reporting for legal and CI guarding against regressions.
- Skills: Playwright, axe-core, WCAG 2.2 AA, accessibility testing, test automation, CI/CD, cron/scheduled jobs, dashboards/reporting, Vue.js
- Portfolio artifact: candidate public rebuild: an open-source accessibility scanner + dashboard (NDA-safe, no Nuuly code)
- Proof: internal only (private org); described in interview, to be rebuilt publicly as the artifact
- Interview story: own initiative that became the legal-compliance tool. Shows ownership and influence without authority, plus turning an audit into a plan (ticket breakdown).
