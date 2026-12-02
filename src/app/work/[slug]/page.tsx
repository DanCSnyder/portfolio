import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { caseStudyHtml, record } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return record.artifacts.map((a) => ({ slug: a.name }));
}

const find = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return record.artifacts.find((a) => a.name === slug);
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const artifact = await find(params);
  return artifact ? { title: artifact.one_liner, description: artifact.one_liner } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const artifact = await find(params);
  if (!artifact) notFound();
  // Markdown comes from this repo's own case-studies/, so it is trusted.
  return <article className="prose" dangerouslySetInnerHTML={{ __html: caseStudyHtml(artifact) }} />;
}
