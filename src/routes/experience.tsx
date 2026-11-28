import { createFileRoute } from '@tanstack/react-router';
import { PageTitle, Eyebrow } from '@/components/portfolio/shared';
import { BulletList, ExternalLink } from '@/components/portfolio/professional';
import { pageHead, experience, certifications, achievements } from '@/lib/portfolio';

export const Route = createFileRoute('/experience')({
  head: () => pageHead('Experience & Certifications', 'Professional experience, certifications and achievements of Ghazanfar Abbas.'),
  component: Experience,
});

function Experience() {
  return (
    <main className="content-wrap">
      <PageTitle
        eyebrow="Experience, certifications & achievements"
        title="Work, learning and recognition."
        description="Real roles, real courses and one real competition result. Nothing here is padded."
      />
      <div className="page-content">
        <section className="section" aria-labelledby="exp-heading">
          <Eyebrow>Professional experience</Eyebrow>
          <h2 id="exp-heading">Medical billing and revenue cycle management.</h2>
          {experience.map((e) => (
            <article className="pro-item" key={e.role}>
              <div>
                <span className="pro-period">{e.period}</span>
                <p className="section-sub">{e.org}</p>
              </div>
              <div>
                <h3>{e.role}</h3>
                <p className="fine-copy">{e.field}. {e.summary}</p>
                <BulletList items={e.highlights} />
              </div>
            </article>
          ))}
        </section>

        <section className="section" aria-labelledby="cert-heading">
          <Eyebrow>Certifications & courses</Eyebrow>
          <h2 id="cert-heading">Completed with Google.</h2>
          {certifications.map((c) => (
            <article className="pro-item" key={c.name}>
              <div>
                <span className="pro-period">{c.issued}</span>
                <p className="section-sub">{c.issuer}</p>
              </div>
              <div>
                <h3>{c.name}</h3>
                {c.url ? <ExternalLink href={c.url}>View credential</ExternalLink> : <p className="pro-muted">Credential link available on request</p>}
              </div>
            </article>
          ))}
        </section>

        <section className="section" aria-labelledby="ach-heading">
          <Eyebrow>Achievements & awards</Eyebrow>
          <h2 id="ach-heading">Recognition.</h2>
          {achievements.map((a) => (
            <article className="pro-item" key={a.title}>
              <div>
                <span className="pro-period">{a.year}</span>
              </div>
              <div>
                <h3>{a.title}</h3>
                <p className="fine-copy">{a.text}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
