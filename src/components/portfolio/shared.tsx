import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navigation, moreNavigation, projects, milestones, profiles, type SitePath } from '@/lib/portfolio';
import { ThemeSwitcher } from './theme-switcher';
export function SiteHeader(){const [open,setOpen]=useState(false);return <header className="site-header"><Link to="/" className="wordmark" onClick={()=>setOpen(false)}><span className="urdu" lang="ur" dir="rtl">غضنیؔ</span><div><div className="wordmark-name">Ghazanfar Abbas</div><div className="wordmark-sub">Between ink and code</div></div></Link><nav aria-label="Main navigation" className="desktop-nav">{navigation.map(n=><Link key={n.to} to={n.to} activeOptions={{exact:true}}>{n.label}</Link>)}<Link to="/contact" className="nav-contact">Let’s connect <span aria-hidden="true">↗</span></Link></nav><div className="header-actions"><ThemeSwitcher/><Button variant="ghost" size="icon" className="mobile-menu-button" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</Button></div>{open&&<nav className="mobile-nav" aria-label="Mobile navigation">{[...navigation,...moreNavigation,{label:'Contact',to:'/contact'}].map(n=><Link key={n.to} to={n.to} onClick={()=>setOpen(false)}>{n.label}</Link>)}</nav>}</header>}
export function SiteFooter(){
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="footer-name">
        <span className="urdu" dir="rtl" lang="ur">غضنیؔ</span>
        <div>Ghazanfar Abbas<p>Software Engineering Student · Poet · Writer</p></div>
      </div>
      <nav className="footer-links" aria-label="Footer navigation">
        <Link to="/projects">Projects</Link>
        <Link to="/skills">Skills</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/resume">Resume</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/poetry">Poetry</Link>
        <Link to="/philosophy">Philosophy</Link>
        <Link to="/journey">Journey</Link>
      </nav>
      <nav className="footer-social" aria-label="Social and contact links">
        <a href={profiles.github} target="_blank" rel="noreferrer noopener">GitHub<span className="sr-only"> (opens in a new tab)</span></a>
        <a href={profiles.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
        <a href={`mailto:${profiles.email}`}>Email</a>
        <a href={profiles.journal} target="_blank" rel="noreferrer noopener">Journal<span className="sr-only"> (opens in a new tab)</span></a>
      </nav>
      <span className="copyright">© {new Date().getFullYear()} Ghazanfar Abbas Ghazni. All rights reserved.</span>
    </footer>
  );
}
export function Eyebrow({children}:{children:React.ReactNode}){return <div className="eyebrow">{children}</div>}
export function TextLink({to,children}:{to:SitePath;children:React.ReactNode}){return <Link to={to} className="text-link">{children}<ArrowUpRight/></Link>}
export function PageTitle({eyebrow,title,description}:{eyebrow:string;title:string;description:string}){return <div className="page-title"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p></div>}
export function LiteraryCards(){return <div className="work-grid"><Link to="/poetry" className="work-item"><span className="work-number">01 / POETRY</span><h3 className="urdu" lang="ur" dir="rtl">غزل و نظم</h3><p>Love, separation, spiritual longing. An evolving conversation with the traditions of Urdu verse.</p><span className="text-link">Explore poetry <ArrowUpRight/></span></Link><Link to="/prose" className="work-item"><span className="work-number">02 / PROSE</span><h3 className="urdu" lang="ur" dir="rtl">افسانے اور نثر</h3><p>Stories, philosophical essays and reflections on the contradictions of being human.</p><span className="text-link">Read the prose <ArrowUpRight/></span></Link><Link to="/philosophy" className="work-item"><span className="work-number">03 / PHILOSOPHY</span><h3 className="urdu" lang="ur" dir="rtl">فکر و فلسفہ</h3><p>Questions of existence, dreams and mortality. A personal notebook, not a final answer.</p><span className="text-link">Enter the notebook <ArrowUpRight/></span></Link></div>}
export function ProjectList({preview=false}:{preview?:boolean}){return <div className="project-list">{projects.slice(0,preview?3:projects.length).map((p,i)=><Link to="/projects" className="project-row" key={p.name}><span className="work-number">0{i+1}</span><div><h3>{p.name}</h3><p>{preview?p.tags.join(' · '):p.summary}</p></div><span className="status">{p.status}</span><ArrowUpRight size={17} className="text-primary" aria-hidden="true"/></Link>)}</div>}
export function Timeline(){return <div className="timeline">{milestones.map(([year,title,text],i)=><div className="timeline-item" key={i}><span className="timeline-year">{year}</span><div><h3>{title}</h3><p>{(text ?? '').split(/([\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff][\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\s]*[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff])/u).map((part,index)=>/[\u0600-\u06ff]/u.test(part)?<bdi key={index} className="urdu" lang="ur" dir="rtl">{part}</bdi>:part)}</p></div></div>)}</div>}
export function BookVisual(){return <div className="book-visual"><img src="/images/khalwat-cover.jpg" alt="Portrait artwork for Khalwat / خلوت, Ghazanfar Abbas’s planned literary collection" className="book-image" width={600} height={894} loading="lazy"/></div>}
export function ContactBand(){return <section className="contact-band"><Eyebrow>A conversation begins with a word</Eyebrow><h2>Words bring us together.</h2><p>Literature, thoughtful ideas, and things worth building.</p><Button asChild className="editorial-button"><Link to="/contact">Let’s connect <ArrowRight/></Link></Button></section>}
