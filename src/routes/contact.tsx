import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageTitle, Eyebrow } from '@/components/portfolio/shared';
import { pageHead } from '@/lib/portfolio';
export const Route=createFileRoute('/contact')({head:()=>pageHead('Contact','Connect with the literary world of Ghazanfar Abbas through his personal journal.'),component:Contact});
function Contact(){return <main className="content-wrap"><PageTitle eyebrow="A conversation begins with a word" title="Let’s find common ground." description="Literature, philosophical conversations, and thoughtful software. There is always room for another perspective."/><div className="page-content two-col"><div><Eyebrow>The personal journal</Eyebrow><h2>Continue the conversation.</h2><p className="fine-copy">Visit my personal blog for writing and reflections.</p><Button asChild className="editorial-button mt-6"><a href="https://ghazanfarabbasghazni.blogspot.com" target="_blank" rel="noreferrer">Visit Ghazni’s journal <ArrowUpRight/></a></Button></div><div><h2>Hala, Sindh.</h2><p className="fine-copy">Pakistan<br/>BS Software Engineering<br/>University of Sindh, Jamshoro</p><p className="fine-copy">Direct email and social profile links have not yet been shared.</p></div></div></main>}
