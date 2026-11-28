import { createFileRoute } from '@tanstack/react-router';
import { Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageTitle, Eyebrow } from '@/components/portfolio/shared';
import { ExternalLink } from '@/components/portfolio/professional';
import { pageHead, profiles } from '@/lib/portfolio';

export const Route = createFileRoute('/contact')({
  head: () => pageHead('Contact', 'Contact Ghazanfar Abbas by email, GitHub or LinkedIn, or read his personal journal.'),
  component: Contact,
});

function Contact() {
  const subject = encodeURIComponent('Hello from your portfolio');
  return (
    <main className="content-wrap">
      <PageTitle
        eyebrow="A conversation begins with a word"
        title="Let’s find common ground."
        description="Software, literature and philosophical conversations. I would be glad to hear from you, whether about a project, a collaboration or a book."
      />
      <div className="page-content two-col">
        <div>
          <Eyebrow>Email</Eyebrow>
          <h2>Write to me.</h2>
          <p className="fine-copy">The best way to reach me is by email. I read every message.</p>
          <Button asChild className="editorial-button mt-6">
            <a href={`mailto:${profiles.email}?subject=${subject}`}>
              <Mail aria-hidden="true" /> {profiles.email}
            </a>
          </Button>
        </div>
        <div>
          <Eyebrow>Profiles</Eyebrow>
          <h2>Elsewhere online.</h2>
          <div className="pro-actions" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <ExternalLink href={profiles.github}>GitHub</ExternalLink>
            <ExternalLink href={profiles.linkedin}>LinkedIn</ExternalLink>
            <ExternalLink href={profiles.journal}>Ghazni’s personal journal</ExternalLink>
          </div>
          <p className="fine-copy">Hala, Sindh, Pakistan<br />BS Software Engineering<br />University of Sindh, Jamshoro</p>
        </div>
      </div>
    </main>
  );
}
