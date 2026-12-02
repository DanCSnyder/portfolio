import type { Metadata } from "next";
import Link from "next/link";
import { record, siteUrl } from "@/lib/content";
import "./globals.css";

const { profile, links } = record;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${profile.name}, ${profile.target_role}`, template: `%s | ${profile.name}` },
  description: profile.summary,
  openGraph: { type: "website", title: `${profile.name}, ${profile.target_role}`, description: profile.headline },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            {profile.name}
          </Link>
          <nav aria-label="Main">
            <Link href="/#work">Work</Link>
            <Link href="/shipped">Shipped</Link>
            <Link href="/cv">CV</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          {links.email && <a href={`mailto:${links.email}`}>Email</a>}
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
        </footer>
      </body>
    </html>
  );
}
