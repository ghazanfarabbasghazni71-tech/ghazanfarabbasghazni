import { createFileRoute } from '@tanstack/react-router';
import { PageTitle, Eyebrow, TextLink } from '@/components/portfolio/shared';
import { BulletList, ChipList } from '@/components/portfolio/professional';
import { pageHead, caseStudy, projects } from '@/lib/portfolio';

export const Route = createFileRoute('/case-study')({
  head: () => pageHead('Case Study: LMS-FET', 'A case study of LMS-FET, a university learning management system website built by Ghazanfar Abbas.'),
  component: CaseStudy,
});

function CaseStudy() {
  const project = projects.find((p) => p.slug === caseStudy.projectSlug);
  const cs = caseStudy;
  return (
    <main className="content-wrap">
      <PageTitle eyebrow="Featured project case study" title={cs.title} description={cs.overview} />
      <div className="page-content">
        {project && (
          <section className="section" aria-labelledby="facts-heading">
            <Eyebrow>At a glance</Eyebrow>
            <h2 id="facts-heading">Project facts.</h2>
            <p className="status">{project.status} · {project.kind}</p>
            {project.tech.length > 0 && <ChipList items={project.tech} label="Tech stack" />}
            {project.problem && <p className="fine-copy"><strong>Problem. </strong>{project.problem}</p>}
            {project.solution && <p className="fine-copy"><strong>Solution. </strong>{project.solution}</p>}
          </section>
        )}
        {cs.role && (
          <section className="section" aria-labelledby="role-heading">
            <Eyebrow>My role</Eyebrow>
            <h2 id="role-heading">What I did.</h2>
            <p className="fine-copy">{cs.role}</p>
          </section>
        )}
        {cs.process.length > 0 && (
          <section className="section" aria-labelledby="process-heading">
            <Eyebrow>Process</Eyebrow>
            <h2 id="process-heading">How it was built.</h2>
            <BulletList items={cs.process} />
          </section>
        )}
        {cs.decisions.length > 0 && (
          <section className="section" aria-labelledby="decisions-heading">
            <Eyebrow>Implementation choices</Eyebrow>
            <h2 id="decisions-heading">Decisions and why.</h2>
            <BulletList items={cs.decisions} />
          </section>
        )}
        {cs.challenges.length > 0 && (
          <section className="section" aria-labelledby="challenges-heading">
            <Eyebrow>Challenges</Eyebrow>
            <h2 id="challenges-heading">What was hard.</h2>
            <BulletList items={cs.challenges} />
          </section>
        )}
        {cs.outcome && (
          <section className="section" aria-labelledby="outcome-heading">
            <Eyebrow>Outcome</Eyebrow>
            <h2 id="outcome-heading">Result and lessons.</h2>
            <p className="fine-copy">{cs.outcome}</p>
          </section>
        )}
        <TextLink to="/projects">Back to all projects</TextLink>
      </div>
    </main>
  );
}
