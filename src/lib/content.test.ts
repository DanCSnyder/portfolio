import { test } from "node:test";
import assert from "node:assert/strict";
import { bragEntries, publicBrag } from "./content.ts";

const entry = `---
type: brag-entry
period_start: 2025
---

# Backfill: Nuuly

### Built a thing
- What I built: the thing
- Impact: +10%
- Proof: internal only (private org)
- Portfolio artifact: none
- Interview story: be ready to explain X
- Some Future Field: unknown`;

test("keeps public fields and the headline", () => {
  const out = publicBrag(entry);
  assert.match(out, /### Built a thing/);
  assert.match(out, /What I built: the thing/);
  assert.match(out, /Impact: \+10%/);
});

test("drops frontmatter, the backfill title, and private or unknown fields", () => {
  const out = publicBrag(entry);
  for (const hidden of ["brag-entry", "# Backfill", "Proof:", "Portfolio artifact:", "Interview story:", "Some Future Field"]) {
    assert.ok(!out.includes(hidden), hidden);
  }
});

test("no real entry leaks prep notes", () => {
  for (const { slug, html } of bragEntries()) {
    assert.ok(!/Interview story|Proof:|Portfolio artifact/.test(html), slug);
  }
});
