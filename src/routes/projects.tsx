import { createFileRoute } from '@tanstack/react-router';
import { PageTitle, Eyebrow, TextLink } from '@/components/portfolio/shared';
import { ProjectCard, ChipList } from '@/components/portfolio/professional';
import { pageHead, projects, otherExplorations, skills } from '@/lib/portfolio';

export const Route = createFileRoute('/projects')({
  head: () => pageHead('Projects & Engineering', 'Projects by Ghazanfar Abbas: LMS-FET, QR Scanner, Sukhan, Bethak, Afiya and FormCraft, with status and details.'),
  component: Projects,
});

function Projects() {
  return (
    <main className="content-wrap">
      <PageTitle
        eyebrow="Sabz-Faam Development House · SFDH"
        title="Where ideas become systems."
        description="Software projects with their honest status. Two are complete; the rest are in development."
      />
      <div className="page-content">
        <section aria-labelledby="featured-heading">
          <h2 id="featured-heading">Projects</h2>
          <div className="pro-grid">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <div style={{ marginTop: 28 }}>
            <TextLink to="/case-study">Read the LMS-FET case study</TextLink>
          </div>
        </section>

        <section className="section" aria-labelledby="explore-heading">
          <Eyebrow>Earlier ideas</Eyebrow>
          <h2 id="explore-heading">Other explorations.</h2>
          <div className="project-list">
            {otherExplorations.map((p, i) => (
              <div className="project-row" key={p.name}>
                <span className="work-number">0{i + 1}</span>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.description}</p>
                </div>
                <span className="status">{p.status}</span>
                <span aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="practice-heading">
          <Eyebrow>The engineering practice</Eyebrow>
          <h2 id="practice-heading">Learning through making.</h2>
          <p className="fine-copy">BS Software Engineering · University of Sindh, Jamshoro</p>
          <ChipList items={[...skills.technical, ...skills.practice]} label="Skills used across projects" />
          <p className="fine-copy">SFDH is my personal software and web development identity. Each project’s status is noted on its card, and source links are added as soon as a project is published on GitHub.</p>
        </section>
      </div>
    </main>
  );
}
