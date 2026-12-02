import type { Metadata } from "next";
import { formatDate, record } from "@/lib/content";

const { profile, links, experience, education } = record;

export const metadata: Metadata = { title: "CV", description: `${profile.name}'s CV: ${profile.headline}` };

export default function Cv() {
  return (
    <>
      <h1>{profile.name}</h1>
      <p className="lede">{profile.target_role} · {profile.location}</p>
      <p>{profile.summary}</p>
      <p className="muted">
        {links.email && <><a href={`mailto:${links.email}`}>{links.email}</a> · </>}
        <a href={links.github}>GitHub</a> · <a href={links.linkedin}>LinkedIn</a>
      </p>

      <h2>Experience</h2>
      {experience.map((job) => (
        <article key={job.org + job.start} className="job">
          <h3>
            {job.title}, {job.org}{" "}
            <span className="muted">
              {formatDate(job.start)} to {formatDate(job.end)}
            </span>
          </h3>
          <p className="muted">{job.context}</p>
          <ul>
            {job.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </article>
      ))}

      <h2>Education</h2>
      {education.map((e) => (
        <p key={e.school}>
          {e.credential}, {e.school} <span className="muted">{e.year}</span>
        </p>
      ))}
    </>
  );
}
