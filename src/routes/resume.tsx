import { createFileRoute } from '@tanstack/react-router';
import { Download, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageTitle, Eyebrow } from '@/components/portfolio/shared';
import { ExternalLink } from '@/components/portfolio/professional';
import { pageHead, cvFile, profiles } from '@/lib/portfolio';

export const Route = createFileRoute('/resume')({
  head: () => pageHead('Resume / CV', 'View or download the CV of Ghazanfar Abbas, software engineering student, and find GitHub and LinkedIn profiles.'),
  component: Resume,
});

function Resume() {
  return (
    <main className="content-wrap">
      <PageTitle
        eyebrow="Resume / CV"
        title="My CV."
        description="A current CV as a PDF. View it in the browser or download a copy."
      />
      <div className="page-content">
        <div className="pro-actions">
          <Button asChild className="editorial-button">
            <a href={cvFile.href} target="_blank" rel="noreferrer noopener">
              <Eye aria-hidden="true" /> View CV (PDF)
            </a>
          </Button>
          <Button asChild variant="outline" className="editorial-button">
            <a href={cvFile.href} download={cvFile.label}>
              <Download aria-hidden="true" /> Download CV
            </a>
          </Button>
        </div>
        <object className="pro-frame" data={cvFile.href} type="application/pdf" aria-label="CV of Ghazanfar Abbas (PDF)">
          <p className="fine-copy" style={{ padding: 24 }}>
            Your browser cannot show the PDF here. Use the buttons above to open or download it.
          </p>
        </object>

        <section className="section" aria-labelledby="profiles-heading">
          <Eyebrow>GitHub & professional profiles</Eyebrow>
          <h2 id="profiles-heading">Find me online.</h2>
          <div className="pro-actions">
            <ExternalLink href={profiles.github}>GitHub</ExternalLink>
            <ExternalLink href={profiles.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={profiles.journal}>Personal journal</ExternalLink>
          </div>
        </section>
      </div>
    </main>
  );
}
