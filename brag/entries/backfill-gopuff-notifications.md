---
type: brag-entry
period_start: 2020-03
period_end: 2021-09
items: 1
status: curated
generator: backfill (from memory, 2026-11-17)
---

# Backfill: Gopuff

## Gopuff, Software Engineer (Shopping)

### Rebuilt the order-status notification microservice on Azure Functions, owning the service and its API, for 30k orders a day
- Problem: The old service was slow and hard to change.
- Role: Built with one other engineer; we owned the service and its API end to end.
- What I built: Re-architected notifications onto Azure Functions (serverless) in Node.js and TypeScript, integrating SendGrid (email) and Twilio (SMS) for order-status updates.
- Impact: Better notification delivery and fewer customer service contacts about order status, across about 30k orders a day. No exact figures; describe direction and scale if asked.
- Skills: Node.js, TypeScript, Azure Functions, serverless architecture, microservices, API design, SendGrid, Twilio, backend ownership
- Portfolio artifact: none (internal service)
- Proof: internal only
- Interview story: your main backend and full-stack story. Be ready for why serverless (scaling with order spikes, independent deploys, easier changes), how failures and retries were handled, and how the API was shaped.
