import { createFileRoute } from '@tanstack/react-router';
import { PageTitle, Eyebrow } from '@/components/portfolio/shared';
import { ChipList, BulletList } from '@/components/portfolio/professional';
import { pageHead, skills, specializations, toolsAndProcess, languages, softSkills } from '@/lib/portfolio';

export const Route = createFileRoute('/skills')({
  head: () => pageHead('Skills', 'Technical skills, specializations, tools and working process of Ghazanfar Abbas, a software engineering student from Sindh.'),
  component: Skills,
});

function Group({ title, note, children }: { title: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="pro-skill-group">
      <h3>{title}</h3>
      {note && <p className="section-sub">{note}</p>}
      {children}
    </div>
  );
}

function Skills() {
  return (
    <main className="content-wrap">
      <PageTitle
        eyebrow="Skills & specializations"
        title="What I work with."
        description="Languages, frameworks and tools I use for web and mobile development, plus the areas I am studying."
      />
      <div className="page-content">
        <section className="section" aria-labelledby="tech-heading">
          <Eyebrow>Technical skills</Eyebrow>
          <h2 id="tech-heading">Languages, frameworks and databases.</h2>
          <Group title="Development">
            <ChipList items={skills.technical} label="Technical skills" />
          </Group>
          <Group title="Practice">
            <ChipList items={skills.practice} label="Practices" />
          </Group>
          <Group title="Currently learning" note="Parallel and distributed computing is part of my current degree coursework.">
            <ChipList items={skills.learning} label="Currently learning" />
          </Group>
          <Group title="Professional tools" note="Software used in my medical billing work.">
            <ChipList items={skills.professionalTools} label="Professional tools" />
          </Group>
        </section>

        <section className="section" aria-labelledby="spec-heading">
          <Eyebrow>Specializations & services</Eyebrow>
          <h2 id="spec-heading">Areas of focus.</h2>
          <ChipList items={specializations} label="Specializations" />
        </section>

        <section className="section" aria-labelledby="process-heading">
          <Eyebrow>Tools & working process</Eyebrow>
          <h2 id="process-heading">How I work.</h2>
          <BulletList items={toolsAndProcess} />
        </section>

        <section className="section" aria-labelledby="creative-heading">
          <Eyebrow>Creative skills</Eyebrow>
          <h2 id="creative-heading">Writing and storytelling.</h2>
          <ChipList items={skills.creative} label="Creative skills" />
        </section>

        <section className="section" aria-labelledby="lang-heading">
          <Eyebrow>Languages & soft skills</Eyebrow>
          <h2 id="lang-heading">Communication.</h2>
          <BulletList items={languages.map((l) => `${l.name}: ${l.note}`)} />
          <ChipList items={softSkills} label="Soft skills" />
        </section>
      </div>
    </main>
  );
}
