export const navigation = [
 {label:'Home',to:'/'},{label:'About',to:'/about'},{label:'Literature',to:'/literature'},{label:'Philosophy',to:'/philosophy'},{label:'Projects',to:'/projects'},{label:'Journey',to:'/journey'},
] as const;
export const projects = [
 {name:'Sukhan',status:'Ongoing concept',description:'A literary workspace for poets and writers. Poetry notes, prose, character planning, qafiya assistance, and Urdu and Sindhi writing.',tech:'Literary tools · Urdu & Sindhi'},
 {name:'Dynamic Poetry Website',status:'Literary project',description:'A database-driven home for poetry, prose, categories and audio cards, built around Ghazni’s literary work.',tech:'PHP · MySQL · Urdu typography'},
 {name:'Writer’s World',status:'Platform concept',description:'A shared literary platform for poetry, prose and writers across Urdu and Sindhi.',tech:'Literature · Community'},
 {name:'FormCraft',status:'Application concept',description:'Multilingual forms for surveys, events and professional use, with Urdu, English and Sindhi support.',tech:'Forms · Multilingual design'},
 {name:'Medical Assistance Platform',status:'Academic project',description:'A Pakistan-focused academic exploration of clearer health information and access to care. Not a medical service or a replacement for doctors.',tech:'Healthcare technology · Academic research'},
];
export const milestones = [
 ['2021','The first words','Began seriously writing poetry, exploring feeling, solitude and a personal voice.'],
 ['2022','A first complete ghazal','Completed a first full ghazal and continued developing an individual poetic voice.'],
 ['2023','Learning the discipline of verse','Began a deeper study of Ilm-e-Arooz, classical meter, qafiya and radeef, revisiting earlier poetry.'],
 ['2026','Between ink and code','Expanded literary, philosophical and software projects while studying software engineering.'],
 ['2026','Pakistan Youth Laureate — Finalist','Selected as a finalist after submitting original Urdu nazms with English translations, including “سبز کچھوا”.'],
];
export const topics=['Existence','Mortality','Dreams','Consciousness','Solitude','Free will','Divine longing','Human contradiction'];
export function pageHead(title:string,description:string) { return {meta:[{title: `${title} — Ghazanfar Abbas | Ghazniؔ`},{name:'description',content:description},{property:'og:title',content:`${title} — Ghazanfar Abbas | Ghazniؔ`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
