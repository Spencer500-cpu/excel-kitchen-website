
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const catalog = 'https://wa.me/c/263783536565';
const whatsapp = 'https://wa.me/263783536565';

const services = [
  { number: '01', title: 'Fitted kitchens', description: 'Beautifully planned kitchens designed around your home, routines and the way you gather.' },
  { number: '02', title: 'Wardrobes & built-in cabinets', description: 'Made-to-measure storage that makes the most of every corner, with thoughtful finishes.' },
  { number: '03', title: 'Vanity units & showers', description: 'Bathroom cabinetry and shower installations that bring function and elegance together.' },
  { number: '04', title: 'Dropped ceilings & interiors', description: 'Carefully detailed ceiling features and interior finishes that transform a room.' },
  { number: '05', title: 'TV wall units', description: 'Custom media walls combining entertainment, display and practical storage.' },
];

const createImages = (folder, count = 5, title = 'Project') =>
  Array.from({ length: count }, (_, index) => ({
    src: `${folder}/${index + 1}.jpeg`,
    alt: `${title} — photograph ${index + 1}`,
  }));

const projectData = [
  { id: 'fitted-kitchen-01', category: 'Kitchens', title: 'Contemporary fitted kitchen', description: 'A thoughtfully planned fitted kitchen combining practical storage with a clean, modern finish.', folder: '/images/projects/kitchens/fitted-kitchen-01', imageCount: 5 },
  { id: 'fitted-kitchen-02', category: 'Kitchens', title: 'Modern fitted kitchen', description: 'A bespoke kitchen installation designed to make everyday cooking and entertaining effortless.', folder: '/images/projects/kitchens/fitted-kitchen-02', imageCount: 5 },
  { id: 'high-gloss-kitchen-01', category: 'Kitchens', title: 'High-gloss fitted kitchen', description: 'Reflective cabinetry and refined detailing create a bright, contemporary kitchen.', folder: '/images/projects/kitchens/high-gloss-kitchen-01', imageCount: 6 },
  { id: 'high-gloss-folkestone', category: 'Kitchens', title: 'Folkestone high-gloss kitchen', description: 'A high-gloss Folkestone finish paired with carefully considered cabinetry.', folder: '/images/projects/kitchens/high-gloss-folkestone', imageCount: 5 },
  { id: 'matte-finish-kitchen', category: 'Kitchens', title: 'Matte-finish fitted kitchen', description: 'A subtle matte finish gives this fitted kitchen a calm and understated character.', folder: '/images/projects/kitchens/matte-finish-kitchen', imageCount: 5 },
  { id: 'petrol-blue-kitchen', category: 'Kitchens', title: 'Petrol blue kitchen', description: 'A distinctive colour choice brings personality to this bespoke kitchen installation.', folder: '/images/projects/kitchens/petrol-blue-kitchen', imageCount: 6 },
  { id: 'storm-grey-kitchen', category: 'Kitchens', title: 'Storm grey kitchen', description: 'A sophisticated grey palette with fitted cabinetry designed around the space.', folder: '/images/projects/kitchens/storm-grey-kitchen', imageCount: 5 },
  { id: 'congo-walnut-kitchen', category: 'Kitchens', title: 'Congo and American walnut kitchen', description: 'A combination of rich wood finishes brings warmth and character to this kitchen.', folder: '/images/projects/kitchens/congo-walnut-kitchen', imageCount: 5 },
  { id: 'cappuccino-kitchen', category: 'Kitchens', title: 'Cappuccino fitted kitchen', description: 'Warm, neutral tones and functional cabinetry come together in this fitted kitchen.', folder: '/images/projects/kitchens/cappuccino-kitchen', imageCount: 5 },
  { id: 'high-gloss-kitchen-02', category: 'Kitchens', title: 'High-gloss kitchen design', description: 'Another bespoke high-gloss installation, showcasing a different layout and finish.', folder: '/images/projects/kitchens/high-gloss-kitchen-02', imageCount: 5 },
  { id: 'high-gloss-grey-kitchen', category: 'Kitchens', title: 'High-gloss grey kitchen', description: 'Contemporary grey cabinetry with a polished finish and practical storage solutions.', folder: '/images/projects/kitchens/high-gloss-grey-kitchen', imageCount: 6 },
  { id: 'walk-in-closet', category: 'Wardrobes', title: 'Walk-in closet', description: 'Custom storage and organised shelving designed to make the most of available space.', folder: '/images/projects/wardrobes/walk-in-closet', imageCount: 5 },
  { id: 'folkestone-wardrobes', category: 'Wardrobes', title: 'Folkestone fitted wardrobes', description: 'Full-height fitted wardrobes finished in a clean, high-gloss Folkestone style.', folder: '/images/projects/wardrobes/gloss-folkestone-wardrobes', imageCount: 5 },
  { id: 'vanity-units', category: 'Bathrooms', title: 'Custom vanity units', description: 'Made-to-measure bathroom cabinetry that combines everyday functionality with elegant detailing.', folder: '/images/projects/bathrooms/vanity-units', imageCount: 5 },
  { id: 'bathrooms-showers', category: 'Bathrooms', title: 'Bathrooms and showers', description: 'Bathroom improvements and shower installations designed for comfort and practicality.', folder: '/images/projects/bathrooms/bathrooms-showers', imageCount: 4 },
  { id: 'tv-cabinet', category: 'TV Units', title: 'Custom TV cabinet', description: 'A made-to-measure media cabinet designed to complement the living space.', folder: '/images/projects/tv-units/tv-cabinet', imageCount: 5 },
  { id: 'tv-wall-displays', category: 'TV Units', title: 'TV cabinets and wall displays', description: 'Integrated media storage and display features that turn a television wall into a focal point.', folder: '/images/projects/tv-units/tv-wall-displays', imageCount: 6 },
  { id: 'dropped-ceilings', category: 'Ceilings & interiors', title: 'Dropped ceilings', description: 'Clean ceiling installations that introduce a refined finish to interior spaces.', folder: '/images/projects/ceilings-interiors/dropped-ceilings', imageCount: 5 },
  { id: 'designed-dropped-ceilings', category: 'Ceilings & interiors', title: 'Designed dropped ceilings', description: 'Decorative ceiling designs incorporating lighting and architectural details.', folder: '/images/projects/ceilings-interiors/designed-dropped-ceilings', imageCount: 6 },
];

const projects = projectData.map((project) => ({
  ...project,
  images: createImages(project.folder, project.imageCount, project.title),
}));

const categories = [
  { name: 'All projects', description: 'The complete collection', icon: '✳' },
  { name: 'Kitchens', description: 'Designed for living', icon: '01' },
  { name: 'Wardrobes', description: 'Storage, made personal', icon: '02' },
  { name: 'Bathrooms', description: 'Everyday refinement', icon: '03' },
  { name: 'TV Units', description: 'Media & display', icon: '04' },
  { name: 'Ceilings & interiors', description: 'Finishing touches', icon: '05' },
];

function Brand({ footer = false }) {
  return (
    <a href="#home" className="brand" aria-label="Excel Kitchens home">
      <img src="/images/excel-kitchens-logo.png" alt="" className="brand-logo" width="57" height="57" />
      <span className="brand-copy">
        <span className="brand-name">excel<span>kitchens</span></span>
        {!footer && <span className="brand-tagline">CREATIVITY MEETS EXPERIENCE</span>}
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);
  const navLinks = [['What we do', '#services'], ['Our work', '#work'], ['The studio', '#studio']];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) menuRef.current?.querySelector('a')?.focus();
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-container">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(([label, href]) => <a key={href} href={href} className="nav-link">{label}</a>)}
          <a href={catalog} target="_blank" rel="noopener noreferrer" className="nav-cta">Start a project <span aria-hidden="true">↗</span></a>
        </nav>
        <button ref={menuButtonRef} type="button" className={`menu-toggle ${menuOpen ? 'active' : ''}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
      </div>
      <div id="mobile-navigation" ref={menuRef} className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label="Mobile navigation">
          {navLinks.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}<span aria-hidden="true">↗</span></a>)}
          <a href={catalog} target="_blank" rel="noopener noreferrer" className="mobile-nav-cta" onClick={() => setMenuOpen(false)}>Start a project ↗</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-image">
        <img
          src="/images/hero-kitchen.jpeg"
          alt="Excel Kitchens contemporary fitted kitchen"
        />
      </div>

      <div className="hero-overlay" />

      <div className="hero-content page-container">
        <div className="hero-eyebrow"><span />INTERIOR DESIGN & FITTED FURNITURE</div>

        <h1>Spaces that feel<br /><em>made for you.</em></h1>

        <p>Thoughtful kitchens and cabinetry, designed around the way you live. From the first sketch to the finishing details, we make every space count.</p>

        <div className="hero-actions">
          <a href={catalog} target="_blank" rel="noopener noreferrer" className="button-primary">
            Let's talk about your space <span aria-hidden="true">↗</span>
          </a>
          <a href="#work" className="button-text">
            Explore our work <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero-bottom-note">
          <span>DESIGNED WITH PURPOSE.</span>
          <span>MADE WITH CARE.</span>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <div><p className="eyebrow">{eyebrow}</p><h2 className="section-title">{title}</h2></div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="services-section section-padding">
      <div className="page-container">
        <SectionHeading eyebrow="What we do" title={<>Considered design.<br /><em>Beautifully made.</em></>} description="We bring thoughtful design and practical craftsmanship together to create spaces that work as beautifully as they look." />
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span><h3>{service.title}</h3><p>{service.description}</p><span className="service-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article className="project-card">
      <button type="button" className="project-button" onClick={() => onOpen(project)} aria-label={`View ${project.title}, ${project.images.length} photographs`}>
        <img src={project.images[0].src} alt={`${project.title} — project photograph`} className="project-image" loading="lazy" decoding="async" />
        <span className="project-view">View project ↗</span>
        <span className="project-caption">
          <span className="project-category">{String(index + 1).padStart(2, '0')} / {project.category}</span>
          <span className="project-title">{project.title}</span>
          <span className="project-photo-count">{project.images.length} photographs</span>
        </span>
      </button>
    </article>
  );
}

function ProjectViewer({ project, onClose }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselReady, setCarouselReady] = useState(false);
  const closeRef = useRef(null);
  const carouselRef = useRef(null);
  const previousFocusRef = useRef(null);
  const touchStartX = useRef(null);
  const activeIndexRef = useRef(0);

  const scrollToImage = useCallback((index) => {
    const next = Math.max(0, Math.min(index, project.images.length - 1));
    activeIndexRef.current = next;
    setActiveIndex(next);
    const track = carouselRef.current;
    const slide = track?.children[next];
    if (track && slide) track.scrollTo({ left: slide.offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [project.images.length]);

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') scrollToImage(activeIndexRef.current + 1);
      if (event.key === 'ArrowLeft') scrollToImage(activeIndexRef.current - 1);
      if (event.key === 'Tab') {
        const focusable = document.querySelectorAll('.project-viewer button:not([disabled]), .project-viewer a[href]');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [onClose, project.id, scrollToImage]);

  useEffect(() => {
    const track = carouselRef.current;
    if (!track) return;
    const handleScroll = () => {
      const width = track.clientWidth || 1;
      const index = Math.round(track.scrollLeft / width);
      const next = Math.max(0, Math.min(index, project.images.length - 1));
      activeIndexRef.current = next;
      setActiveIndex(next);
    };
    track.addEventListener('scroll', handleScroll, { passive: true });
    setCarouselReady(true);
    return () => track.removeEventListener('scroll', handleScroll);
  }, [project.images.length]);

  const handleTouchStart = (event) => { touchStartX.current = event.touches[0].clientX; };
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - event.changedTouches[0].clientX;
    if (Math.abs(delta) > 45) scrollToImage(activeIndex + (delta > 0 ? 1 : -1));
    touchStartX.current = null;
  };

  return (
    <div className="project-viewer" role="dialog" aria-modal="true" aria-labelledby="viewer-title" onClick={onClose}>
      <button ref={closeRef} type="button" className="viewer-close" onClick={onClose} aria-label="Close project viewer">×</button>
      <div className="viewer-panel" onClick={(event) => event.stopPropagation()}>
        <div className="viewer-heading">
          <div><span className="viewer-category">{project.category}</span><h2 id="viewer-title">{project.title}</h2><p>{project.description}</p></div>
          <a className="viewer-enquiry" href={`${whatsapp}?text=${encodeURIComponent(`Hello Excel Kitchens, I'm interested in a project like "${project.title}". Please get in touch.`)}`} target="_blank" rel="noopener noreferrer">Enquire about a similar project ↗</a>
        </div>
        <div className="viewer-gallery">
          <button type="button" className="viewer-arrow viewer-prev" onClick={() => scrollToImage(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous photograph">‹</button>
          <div className="viewer-track" ref={carouselRef} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} aria-label={`${project.title} photographs`}>
            {project.images.map((image, index) => (
              <figure className="viewer-slide" key={image.src}>
                <img src={image.src} alt={`${project.title} — photograph ${index + 1}`} draggable="false" />
              </figure>
            ))}
          </div>
          <button type="button" className="viewer-arrow viewer-next" onClick={() => scrollToImage(activeIndex + 1)} disabled={activeIndex === project.images.length - 1} aria-label="Next photograph">›</button>
        </div>
        <div className="viewer-controls">
          <span className="viewer-counter">{String(activeIndex + 1).padStart(2, '0')} <span>/</span> {String(project.images.length).padStart(2, '0')}</span>
          <div className="viewer-dots" aria-label="Choose photograph">
            {project.images.map((image, index) => <button key={image.src} type="button" className={activeIndex === index ? 'active' : ''} onClick={() => scrollToImage(index)} aria-label={`Show photograph ${index + 1}`} aria-current={activeIndex === index ? 'true' : undefined} />)}
          </div>
          <span className="viewer-hint">{carouselReady ? 'Swipe or use arrows to explore' : 'Project photographs'}</span>
        </div>
      </div>
    </div>
  );
}

function Work() {
  const [activeCategory, setActiveCategory] = useState('All projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const filteredProjects = activeCategory === 'All projects' ? projects : projects.filter((project) => project.category === activeCategory);

  const closeViewer = useCallback(() => setSelectedProject(null), []);

  return (
    <section id="work" className="work-section section-padding">
      <div className="page-container">
        <SectionHeading eyebrow="Selected work" title={<>Made for <em>living.</em></>} description="A collection of kitchens, fitted cabinetry and interior projects crafted with care and attention to detail." />
        <div className="portfolio-toolbar">
          <div className="category-filters" role="group" aria-label="Filter projects by category">
            {categories.map((category) => {
              const count = category.name === 'All projects'
                ? projects.length
                : projects.filter((project) => project.category === category.name).length;
              const isActive = activeCategory === category.name;

              return (
                <button
                  key={category.name}
                  type="button"
                  className={`filter-button ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.name)}
                  aria-pressed={isActive}
                  aria-label={`${category.name}, ${count} ${count === 1 ? 'project' : 'projects'}`}
                >
                  <span className="filter-icon" aria-hidden="true">{category.icon}</span>
                  <span className="filter-copy">
                    <span className="filter-name">{category.name}</span>
                    <span className="filter-description">{category.description}</span>
                  </span>
                  <span className="filter-count" aria-hidden="true">{String(count).padStart(2, '0')}</span>
                </button>
              );
            })}
          </div>
          <div className="portfolio-status" aria-live="polite" aria-atomic="true">
            <span className="portfolio-count">Showing <strong>{filteredProjects.length}</strong> {filteredProjects.length === 1 ? 'project' : 'projects'}</span>
            <span className="portfolio-current">{activeCategory}</span>
          </div>
        </div>
        <div className="projects-grid" aria-live="polite">
          {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={setSelectedProject} />)}
        </div>
        <div className="work-footer"><span>YOUR SPACE. YOUR IDEAS. OUR CRAFT.</span><a href={catalog} target="_blank" rel="noopener noreferrer">Explore more on WhatsApp ↗</a></div>
      </div>
      {selectedProject && <ProjectViewer key={selectedProject.id} project={selectedProject} onClose={closeViewer} />}
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="studio-section section-padding">
      <div className="page-container studio-grid">
        <div className="studio-image-wrap">
          <img src="/images/kitchen-island.webp" alt="Excel Kitchens fitted kitchen with island and integrated cabinetry" loading="lazy" decoding="async" className="studio-image" />
          <span className="studio-image-label">EXCEL KITCHENS / CRAFT & DETAIL</span>
        </div>
        <div className="studio-content">
          <p className="eyebrow">Creativity meets experience</p>
          <h2 className="section-title">Your ideas, shaped<br />into <em>everyday life.</em></h2>
          <p>Every home has its own character. We take time to understand yours, then bring together layout, materials and fine details to create a space that feels natural from day one.</p>
          <p>Whether you're planning one room or imagining a wider interior refresh, we'll help you find a clear way forward.</p>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="studio-link">Meet your design partner <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <>
      <section className="contact-section">
        <div className="page-container">
          <p className="eyebrow">Start with a conversation</p>
          <h2>Let's make your space<br /><em>work beautifully.</em></h2>
          <p>Have an idea in mind? We'd love to hear about it.</p>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="button-primary contact-button">Discuss your project <span aria-hidden="true">↗</span></a>
        </div>
      </section>
      <footer id="contact" className="site-footer">
        <div className="page-container footer-grid">
          <div><Brand footer /><p className="footer-description">Interior design and fitted furniture, thoughtfully made for your home.</p></div>
          <div className="footer-contact">
            <p className="eyebrow">Let's talk</p><h3>Have a project in mind?</h3>
            <p>Tell us what you have in mind and we'll help you plan the next step.</p>
            <div className="footer-links">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: +263 78 353 6565 ↗</a>
              <a href="mailto:extencia.ray@gmail.com">extencia.ray@gmail.com</a>
              <a href={catalog} target="_blank" rel="noopener noreferrer">Browse our WhatsApp catalogue ↗</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom"><div className="page-container"><span>© {new Date().getFullYear()} Excel Kitchens (Pvt) Ltd</span><span>Creativity meets experience</span></div></div>
      </footer>
    </>
  );
}

function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 420);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  const backToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="floating-actions" aria-label="Quick actions">
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'is-visible' : ''}`}
        onClick={backToTop}
        aria-label="Back to top"
        tabIndex={showBackToTop ? 0 : -1}
        aria-hidden={!showBackToTop}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
        </svg>
      </button>

      <a
        className="floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Excel Kitchens on WhatsApp"
      >
        <img
          src="https://cdn.jsdelivr.net/npm/simple-icons@v15/icons/whatsapp.svg"
          alt=""
          aria-hidden="true"
          draggable="false"
        />
      </a>
    </div>
  );
}

function App() {
  return <><Header /><main><Hero /><Services /><Work /><Studio /></main><Contact /><FloatingActions /></>;
}

createRoot(document.getElementById('root')).render(<App />);
