import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { marked } from "marked";

const ROOT = process.cwd();
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

export type Artifact = {
  name: string;
  one_liner: string;
  url: string;
  repo: string;
  depth: number;
  skills: string[];
  evidence: string[];
  case_study: string;
};

export type Experience = {
  title: string;
  org: string;
  start: string;
  end: string;
  context: string;
  bullets: string[];
};

export const record: {
  profile: { name: string; headline: string; target_role: string; summary: string; location: string };
  links: { site: string; github: string; linkedin: string; email?: string };
  experience: Experience[];
  education: { school: string; credential: string; year: string }[];
  artifacts: Artifact[];
} = JSON.parse(read("portfolio.json"));

export const siteUrl =
  record.links.site ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export function caseStudyHtml(artifact: Artifact) {
  return marked.parse(read(artifact.case_study), { async: false });
}

// Allowlist, not blocklist: Proof, Portfolio artifact and Interview story are private prep notes.
const PUBLIC_FIELDS = new Set(["Context", "Problem", "Users", "Origin", "Role", "Scope", "What I built", "Impact", "Skills"]);

/** Strips frontmatter, the "# Backfill" title and any non-public "- Field:" bullet from a brag entry. */
export function publicBrag(md: string) {
  return md
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .split("\n")
    .filter((line) => !line.startsWith("# "))
    .filter((line) => {
      const field = line.match(/^- ([A-Za-z ]+):/)?.[1];
      return !field || PUBLIC_FIELDS.has(field);
    })
    .join("\n")
    .trim();
}

export function bragEntries() {
  const dir = "brag/entries";
  return readdirSync(join(ROOT, dir))
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const md = read(join(dir, f));
      const period = md.match(/^period_start: (.+)$/m)?.[1] ?? "";
      return { slug: f.replace(/\.md$/, ""), period, html: marked.parse(publicBrag(md), { async: false }) };
    })
    .sort((a, b) => b.period.localeCompare(a.period));
}

export const formatDate = (d: string) => (d === "present" ? "Present" : d.replace(/^(\d{4})-(\d{2})$/, "$2/$1"));
