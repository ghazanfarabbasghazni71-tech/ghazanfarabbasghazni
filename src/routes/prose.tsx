import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { PageTitle } from '@/components/portfolio/shared';
import { EssayReader } from '@/components/portfolio/reader';
import { pageHead } from '@/lib/portfolio';
export const Route=createFileRoute('/prose')({head:()=>pageHead('Prose','Afsanay, philosophical essays and reflections by Ghazni, including the essay جوازِ فنا.'),component:Prose});
function Prose(){const [category,setCategory]=useState('All prose');return <main className="content-wrap"><PageTitle eyebrow="Beyond the verse" title="Stories. Questions. Reflections." description="A space for afsana, philosophical inquiry and literary essays — attentive to the inner life and its contradictions."/><div className="page-content"><div className="archive-tabs">{['All prose','Afsana','Philosophy','Literary essays','Reflections'].map(c=><Button size="sm" variant={category===c?'default':'outline'} aria-pressed={category===c} key={c} onClick={()=>setCategory(c)}>{c}</Button>)}</div>{category==='All prose'||category==='Philosophy'?<EssayReader/>:<div className="empty-archive"><h2>{category}</h2><p>Selected works are being prepared. Complete original texts will be shared here when available.</p></div>}</div></main>}
