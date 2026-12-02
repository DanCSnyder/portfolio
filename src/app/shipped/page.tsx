import type { Metadata } from "next";
import { bragEntries } from "@/lib/content";

export const metadata: Metadata = {
  title: "Shipped",
  description: "A running log of features and systems I've shipped, with the impact each one had.",
};

export default function Shipped() {
  return (
    <>
      <h1>Shipped</h1>
      <p className="lede">Features and systems I&apos;ve shipped, newest first, with the impact each one had.</p>
      {bragEntries().map((e) => (
        <article key={e.slug} className="prose entry" dangerouslySetInnerHTML={{ __html: e.html }} />
      ))}
    </>
  );
}
