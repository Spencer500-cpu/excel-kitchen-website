import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const catalog = 'https://wa.me/c/263783536565';
const whatsapp = 'https://wa.me/263783536565';
const services = [
  ['Fitted kitchens', 'A kitchen planned around your home, routines and the way you gather.'],
  ['Wardrobes & built-in cabinets', 'Made-to-measure storage designed to make the most of every corner.'],
  ['Vanity units & showers', 'Bathroom cabinetry and shower work to complete your space.'],
  ['Dropped ceilings & interiors', 'Ceiling features and considered interior details for a more finished room.'],
  ['TV wall units', 'Custom media walls that bring storage, display and entertainment together.'],
];
const projects = [
  { image:'modern-grey-kitchen.png', alt:'Contemporary grey fitted kitchen with a bright island', category:'01 / Kitchen', title:'A kitchen made for gathering', wide:true },
  { image:'walk-in-wardrobe.jpg', alt:'Illuminated black-framed walk-in wardrobe', category:'02 / Wardrobes', title:'Storage with presence' },
  { image:'vanity-unit.png', alt:'Wall-mounted vanity cabinet with vessel basin', category:'03 / Bathrooms', title:'A quieter kind of luxury' },
  { image:'feature-wall-cabinet.png', alt:'Custom wood and glass feature-wall cabinetry', category:'04 / Living spaces', title:'A feature wall, beautifully fitted' },
  { image:'built-in-wardrobe.png', alt:'Full-height built-in wardrobe with open shelving', category:'05 / Built-in storage', title:'Made to fit your everyday' },
  { image:'dropped-ceiling-room.png', alt:'Finished interior with a clean dropped ceiling', category:'06 / Dropped ceilings', title:'A refined finish overhead' },
  { image:'decorative-ceiling-lounge.png', alt:'Decorative dropped ceiling with recessed lighting', category:'07 / Ceiling design', title:'Light and detail in balance' },
  { image:'feature-ceiling-kitchen.png', alt:'Modern kitchen with a feature ceiling and blue cove lighting', category:'08 / Feature ceilings', title:'A ceiling that sets the mood' },
  { image:'led-tv-feature-wall.png', alt:'Custom media wall with blue LED lighting and floating cabinets', category:'09 / TV wall units', title:'A feature wall built around you' },
  { image:'built-in-media-wall.png', alt:'Built-in media wall with wood slats and cabinet storage', category:'10 / Media walls', title:'Storage with a focal point' },
];

function Brand({ footer=false }) {
  return <a href="#home" className="inline-flex items-center gap-3" aria-label="Excel Kitchens home">
    <img className="h-14 w-14 rounded-md bg-white object-contain sm:h-[4.5rem] sm:w-[4.5rem]" src="images/excel-kitchens-logo.png" alt="Excel Kitchens — Creativity meets experience" />
    <span className="leading-none"><span className="serif text-3xl font-medium tracking-tight sm:text-4xl">excel<span className="ml-1 font-normal italic text-gold">kitchens</span></span>{!footer && <span className="mt-2 block text-[9px] font-medium tracking-[.24em] text-white/70 sm:text-[10px]">CREATIVITY MEETS EXPERIENCE</span>}</span>
  </a>;
}
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return <header className="absolute inset-x-0 top-0 z-20 text-white"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
    <Brand /><nav className="hidden items-center gap-8 text-sm text-white/85 md:flex" aria-label="Main navigation">
      <a className="transition hover:text-gold" href="#services">What we do</a><a className="transition hover:text-gold" href="#work">Our work</a><a className="transition hover:text-gold" href="#studio">The studio</a>
      <a className="rounded-full border border-white/60 px-5 py-2.5 transition hover:border-gold hover:bg-gold hover:text-ink" href={catalog} target="_blank" rel="noreferrer">Start a project ↗</a>
    </nav>
    <button className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 md:hidden" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
      <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
      <span className="flex w-5 flex-col gap-[5px]" aria-hidden="true"><span className={`h-0.5 w-full bg-current transition-transform ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`} /><span className={`h-0.5 w-full bg-current transition-opacity ${menuOpen ? 'opacity-0' : ''}`} /><span className={`h-0.5 w-full bg-current transition-transform ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} /></span>
    </button>
  </div>
  <nav id="mobile-navigation" aria-label="Mobile navigation" className={`absolute inset-x-0 top-full border-t border-white/15 bg-ink px-5 transition-all duration-300 md:hidden ${menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'}`}>
    <div className="mx-auto flex max-w-7xl flex-col py-3 text-sm">
      <a onClick={closeMenu} className="border-b border-white/10 py-4" href="#services">What we do</a>
      <a onClick={closeMenu} className="border-b border-white/10 py-4" href="#work">Our work</a>
      <a onClick={closeMenu} className="border-b border-white/10 py-4" href="#studio">The studio</a>
      <a onClick={closeMenu} className="mt-4 rounded-full bg-gold px-5 py-3 text-center font-semibold text-ink" href={catalog} target="_blank" rel="noreferrer">Start a project ↗</a>
    </div>
  </nav></header>;
}
function Hero() {
  return <section id="home" className="hero relative flex min-h-[690px] items-end bg-cover bg-center text-white sm:min-h-[760px]"><div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-36 sm:px-8 sm:pb-24 lg:px-12 lg:pb-28">
    <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.24em] text-gold"><span className="h-px w-9 bg-gold" />Interior design & fitted furniture</p>
    <h1 className="serif max-w-3xl text-5xl leading-[1.06] sm:text-6xl lg:text-7xl">Spaces that feel<br/><em className="font-medium text-gold">made for you.</em></h1>
    <p className="mt-7 max-w-xl text-base leading-7 text-white/80 sm:text-lg">Thoughtful kitchens and cabinetry, designed around the way you live. From the first sketch to the finishing details, we make every space count.</p>
    <div className="mt-9 flex flex-wrap items-center gap-5"><a href={catalog} target="_blank" rel="noreferrer" className="rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white">Let’s talk about your space ↗</a><a href="#work" className="text-sm underline decoration-white/40 underline-offset-4 hover:text-gold">Explore our work</a></div>
  </div></section>;
}
function Services() {
  return <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12"><div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
    <div><p className="eyebrow">What we do</p><h2 className="serif max-w-lg text-4xl leading-tight sm:text-5xl">Considered design.<br/><em>Beautifully made.</em></h2></div>
    <div><p className="max-w-2xl text-lg leading-8 text-muted">Excel Kitchens is an interior design studio creating fitted spaces with purpose and personality. We bring design thinking and practical craftsmanship together, so each detail works as well as it looks.</p>
      <div className="mt-10 grid gap-x-8 sm:grid-cols-2">{services.map(([title,desc],i)=><article key={title} className="border-t border-black/15 py-6"><span className="text-xs text-gold">0{i+1}</span><h3 className="serif mt-3 text-2xl">{title}</h3><p className="mt-2 text-sm leading-6 text-muted">{desc}</p></article>)}</div>
    </div>
  </div></section>;
}
function ProjectCard({ project, onOpen }) {
  return <figure className={`group relative min-h-[340px] overflow-hidden bg-[#d8d4c9] ${project.wide?'sm:col-span-2 lg:col-span-2':''}`}>
    <button type="button" className="absolute inset-0 h-full w-full cursor-zoom-in text-left focus:outline-none focus-visible:ring-4 focus-visible:ring-gold" onClick={() => onOpen(project)} aria-label={`View larger photo: ${project.title}`}>
      <img className="project-photo absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]" src={`images/${project.image}`} alt={project.alt} loading="lazy" />
      <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-2 text-xs text-white opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">View photo ↗</span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-6 pb-6 pt-16 text-white"><span className="block text-xs uppercase tracking-[.2em] text-gold">{project.category}</span><span className="serif mt-1 block text-2xl">{project.title}</span></span>
    </button>
  </figure>;
}
function Work() {
  const [selectedProject, setSelectedProject] = useState(null);
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = event => { if (event.key === 'Escape') setSelectedProject(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);
  return <section id="work" className="bg-[#eae8e1] py-20 sm:py-28"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
    <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="eyebrow">Selected work</p><h2 className="serif text-4xl sm:text-5xl">Made for living.</h2></div><p className="max-w-sm text-sm leading-6 text-muted">A selection of kitchens, fitted cabinetry and interior projects crafted by Excel Kitchens.</p></div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{projects.map(project=><ProjectCard key={project.image} project={project} onOpen={setSelectedProject}/>)}</div>
  </div>{selectedProject && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={() => setSelectedProject(null)}>
    <button type="button" className="absolute right-4 top-4 z-10 rounded-full bg-white/10 px-4 py-2 text-2xl leading-none text-white hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold" aria-label="Close image viewer" onClick={() => setSelectedProject(null)}>×</button>
    <div className="flex max-h-full max-w-6xl flex-col items-center gap-4" onClick={event => event.stopPropagation()}>
      <img className="max-h-[78vh] max-w-full object-contain" src={`images/${selectedProject.image}`} alt={selectedProject.alt}/>
      <p className="text-center text-sm text-white"><span className="mr-2 uppercase tracking-widest text-gold">{selectedProject.category}</span>{selectedProject.title}</p>
    </div>
  </div>}</section>;
}
function Studio() {
  return <section id="studio" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center lg:gap-20 lg:px-12">
    <div className="relative min-h-[390px] overflow-hidden bg-[#d8d4c9]"><img className="project-photo absolute inset-0 h-full w-full object-cover" src="images/kitchen-island.png" alt="Excel Kitchens fitted kitchen with island and integrated cabinetry" loading="lazy"/></div>
    <div><p className="eyebrow">Creativity meets experience</p><h2 className="serif text-4xl leading-tight sm:text-5xl">Your ideas, shaped<br/>into everyday life.</h2><p className="mt-6 text-base leading-7 text-muted">Every home has its own character. We take time to understand yours, then bring together layout, materials and fine details to create a space that feels natural from day one.</p><p className="mt-4 text-base leading-7 text-muted">Whether you’re planning one room or imagining a wider interior refresh, we’ll help you find a clear way forward.</p><a href={catalog} target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 text-sm font-semibold">Meet your design partner <span className="text-gold">↗</span></a></div>
  </section>;
}
function Contact() {
  return <><section className="bg-ink px-5 py-16 text-center text-white sm:px-8 sm:py-20"><p className="eyebrow">Start with a conversation</p><h2 className="serif mx-auto max-w-3xl text-4xl leading-tight sm:text-5xl">Let’s make your space<br/><em className="text-gold">work beautifully.</em></h2><a href={catalog} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-white">Discuss your project ↗</a></section>
  <footer id="contact" className="bg-paper"><div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:px-12"><div><Brand footer/><p className="mt-5 max-w-sm text-sm leading-6 text-muted">Interior design and fitted furniture, thoughtfully made for your home.</p></div>
    <div className="md:justify-self-end"><p className="eyebrow">Let’s talk</p><p className="serif mt-3 text-2xl">Have a project in mind?</p><p className="mt-2 max-w-sm text-sm leading-6 text-muted">Tell us what you have in mind and we’ll help you plan the next step.</p><div className="mt-5 flex flex-col items-start gap-3 text-sm"><a className="border-b border-ink pb-1 font-semibold" href={whatsapp} target="_blank" rel="noreferrer">WhatsApp: +263 78 353 6565 ↗</a><a className="border-b border-ink pb-1 font-semibold" href="mailto:extencia.ray@gmail.com">extencia.ray@gmail.com</a><a className="text-muted underline underline-offset-4" href={catalog} target="_blank" rel="noreferrer">Browse the WhatsApp catalog ↗</a></div></div>
  </div><div className="border-t border-black/10"><div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-5 text-xs text-muted sm:px-8 lg:px-12"><span>© 2026 Excel Kitchens (Pvt) Ltd</span><span>Creativity meets experience</span></div></div></footer></>;
}
function App() { return <><Header/><main><Hero/><Services/><Work/><Studio/></main><Contact/></>; }

createRoot(document.getElementById('root')).render(<App/>);
