import Link from "next/link";
import { formatDate, record, siteUrl } from "@/lib/content";

const { profile, links, experience, artifacts } = record;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.target_role,
  description: profile.headline,
  address: { "@type": "PostalAddress", addressLocality: profile.location },
  url: siteUrl,
  sameAs: [links.github, links.linkedin],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

      <section className="hero">
        <h1>{profile.name}</h1>
        <p className="lede">{profile.headline}</p>
        <p>{profile.summary}</p>
        <p className="muted">
          {profile.location} ·{" "}
          {links.email && (
            <>
              <a href={`mailto:${links.email}`}>Email me</a> ·{" "}
            </>
          )}
          <a href={links.github}>GitHub</a> · <a href={links.linkedin}>LinkedIn</a> · <Link href="/cv">CV</Link>
        </p>
      </section>

      <section id="work" aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <ul className="cards">
          {artifacts.map((a) => (
            <li key={a.name} className="card">
              <h3>
                <Link href={`/work/${a.name}`}>{a.one_liner}</Link>
              </h3>
              <p className="muted">{a.skills.join(" · ")}</p>
              <p>
                <Link href={`/work/${a.name}`}>Read the case study</Link> · <a href={a.url}>Live site</a>
                {a.repo && (
                  <>
                    {" "}
                    · <a href={a.repo}>Code</a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="exp-heading">
        <h2 id="exp-heading">Experience highlights</h2>
        {experience.slice(0, 4).map((job) => (
          <article key={job.org + job.start} className="job">
            <h3>
              {job.title}, {job.org}{" "}
              <span className="muted">
                {formatDate(job.start)} to {formatDate(job.end)}
              </span>
            </h3>
            <ul>
              {job.bullets.slice(0, 2).map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
        <p>
          <Link href="/cv">Full CV</Link> · <Link href="/shipped">Shipped log</Link>
        </p>
      </section>
    </>
  );
}
