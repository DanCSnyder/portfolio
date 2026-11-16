---
type: brag-entry
period_start: 2024
period_end: 2024
items: 1
status: curated
generator: backfill (from memory, 2026-11-15)
---

# Backfill: Nuuly

## Nuuly, Software Engineer (CX Web)

### Led the box-scanning return flow, registering returns as soon as the carrier scans the box instead of waiting on warehouse check-in, cutting drop-off in the return process 27%
- Problem: Before, a return only registered once the box got back to the warehouse and was checked in, so subscribers waited with no feedback. Now it registers at the carrier scan, and the UI shows the box's status.
- Role: Led design and implementation.
- What I built: An animated box-scanning UI in Vue.js using Lottie.js (picked for its rendering performance), plus custom GA4 events to measure each step of the return funnel.
- Impact: Analytics (the custom GA4 funnel events) showed a 27% reduction in subscriber drop-off during the return process.
- Skills: Vue.js, Lottie.js, animation/performance, GA4 custom events, funnel analytics, feature leadership
- Portfolio artifact: none (internal feature)
- Proof: internal only (private org)
- Interview story: removing a wait from the customer journey, and instrumenting your own feature so its impact is measurable. Be ready to explain why Lottie (performance compared with GIF/video or CSS animation) and how the GA4 events defined the funnel.
