import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/portfolio';

export function ChipList({ items, label }: { items: readonly string[]; label?: string }) {
  return (
    <ul className="topic-list" aria-label={label} style={{ listStyle: 'none', padding: 0 }}>
      {items.map((t) => (
        <li className="topic" key={t}>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer noopener">
      {children}
      <ArrowUpRight aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pro-block">
      <h4>{title}</h4>
      {children}
    </div>
  );
}

export function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="pro-bullets">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className="pro-card" id={p.slug}>
      <div className="pro-card-head">
        <div>
          <span className="work-number">{p.kind}</span>
          <h3>{p.name}</h3>
        </div>
        <span className="status">{p.status}</span>
      </div>
      {p.screenshot && <img className="pro-shot" src={p.screenshot} alt={p.screenshotAlt} loading="lazy" />}
      <p className="fine-copy">{p.summary}</p>
      {p.problem && <Block title="Problem"><p className="fine-copy">{p.problem}</p></Block>}
      {p.solution && <Block title="Solution"><p className="fine-copy">{p.solution}</p></Block>}
      {p.role && <Block title="My role"><p className="fine-copy">{p.role}</p></Block>}
      {p.tech.length > 0 && <Block title="Tech stack"><ChipList items={p.tech} label={`${p.name} tech stack`} /></Block>}
      {p.tech.length === 0 && p.tags.length > 0 && <ChipList items={p.tags} label={`${p.name} topics`} />}
      <div className="pro-links">
        {p.repoUrl ? <ExternalLink href={p.repoUrl}>Source code</ExternalLink> : <span className="pro-muted">Source code: not yet published</span>}
        {p.liveUrl && <ExternalLink href={p.liveUrl}>Live demo</ExternalLink>}
      </div>
    </article>
  );
}
