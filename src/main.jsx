
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const catalog = 'https://wa.me/c/263783536565';
const whatsapp = 'https://wa.me/263783536565';

const services = [
  {
    number: '01',
    title: 'Fitted kitchens',
    description:
      'Beautifully planned kitchens designed around your home, routines and the way you gather.',
  },
  {
    number: '02',
    title: 'Wardrobes & built-in cabinets',
    description:
      'Made-to-measure storage that makes the most of every corner, with thoughtful finishes.',
  },
  {
    number: '03',
    title: 'Vanity units & showers',
    description:
      'Bathroom cabinetry and shower installations that bring function and elegance together.',
  },
  {
    number: '04',
    title: 'Dropped ceilings & interiors',
    description:
      'Carefully detailed ceiling features and interior finishes that transform a room.',
  },
  {
    number: '05',
    title: 'TV wall units',
    description:
      'Custom media walls combining entertainment, display and practical storage.',
  },
];

const projects = [
  {
    image: 'modern-grey-kitchen.png',
    alt: 'Contemporary grey fitted kitchen with a bright island',
    category: 'Kitchen',
    title: 'A kitchen made for gathering',
    wide: true,
  },
  {
    image: 'walk-in-wardrobe.jpg',
    alt: 'Illuminated black-framed walk-in wardrobe',
    category: 'Wardrobes',
    title: 'Storage with presence',
  },
  {
    image: 'vanity-unit.png',
    alt: 'Wall-mounted vanity cabinet with vessel basin',
    category: 'Bathrooms',
    title: 'A quieter kind of luxury',
  },
  {
    image: 'feature-wall-cabinet.png',
    alt: 'Custom wood and glass feature-wall cabinetry',
    category: 'Living spaces',
    title: 'A feature wall, beautifully fitted',
  },
  {
    image: 'built-in-wardrobe.png',
    alt: 'Full-height built-in wardrobe with open shelving',
    category: 'Built-in storage',
    title: 'Made to fit your everyday',
  },
  {
    image: 'dropped-ceiling-room.png',
    alt: 'Finished interior with a clean dropped ceiling',
    category: 'Interiors',
    title: 'A refined finish overhead',
  },
  {
    image: 'decorative-ceiling-lounge.png',
    alt: 'Decorative dropped ceiling with recessed lighting',
    category: 'Ceiling design',
    title: 'Light and detail in balance',
  },
  {
    image: 'feature-ceiling-kitchen.png',
    alt: 'Modern kitchen with a feature ceiling and blue cove lighting',
    category: 'Feature ceilings',
    title: 'A ceiling that sets the mood',
  },
  {
    image: 'led-tv-feature-wall.png',
    alt: 'Custom media wall with blue LED lighting and floating cabinets',
    category: 'TV wall units',
    title: 'A feature wall built around you',
  },
  {
    image: 'built-in-media-wall.png',
    alt: 'Built-in media wall with wood slats and cabinet storage',
    category: 'Media walls',
    title: 'Storage with a focal point',
  },
];

function Brand({ footer = false }) {
  return (
    <a href="#home" className="brand" aria-label="Excel Kitchens home">
      <img
        src="images/excel-kitchens-logo.png"
        alt=""
        className="brand-logo"
      />
      <span className="brand-copy">
        <span className="brand-name">
          excel<span>kitchens</span>
        </span>
        {!footer && (
          <span className="brand-tagline">
            CREATIVITY MEETS EXPERIENCE
          </span>
        )}
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  useEffect(() => {
    if (menuOpen) {
      menuRef.current?.querySelector('a')?.focus();
    }
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  const navLinks = [
    ['What we do', '#services'],
    ['Our work', '#work'],
    ['The studio', '#studio'],
  ];

  return (
    <header
      className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
    >
      <div className="nav-container">
        <Brand />

        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}

          <a
            href={catalog}
            target="_blank"
            rel="noreferrer"
            className="nav-cta"
          >
            Start a project <span>↗</span>
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-navigation"
        ref={menuRef}
        className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav aria-label="Mobile navigation">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
              <span>↗</span>
            </a>
          ))}

          <a
            href={catalog}
            target="_blank"
            rel="noreferrer"
            className="mobile-nav-cta"
            onClick={() => setMenuOpen(false)}
          >
            Start a project ↗
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />

      <div className="hero-content page-container">
        <div className="hero-eyebrow">
          <span />
          INTERIOR DESIGN & FITTED FURNITURE
        </div>

        <h1>
          Spaces that feel
          <br />
          <em>made for you.</em>
        </h1>

        <p>
          Thoughtful kitchens and cabinetry, designed around the
          way you live. From the first sketch to the finishing
          details, we make every space count.
        </p>

        <div className="hero-actions">
          <a href={catalog} target="_blank" rel="noreferrer" className="button-primary">
            Let's talk about your space <span>↗</span>
          </a>

          <a href="#work" className="button-text">
            Explore our work <span>↓</span>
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
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
      </div>

      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="services-section section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow="What we do"
          title={<>Considered design.<br /><em>Beautifully made.</em></>}
          description="We bring thoughtful design and practical craftsmanship together to create spaces that work as beautifully as they look."
        />

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="service-line" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onOpen }) {
  return (
    <article
      className={`project-card ${project.wide ? 'project-wide' : ''}`}
      style={{ '--card-index': index }}
    >
      <button
        type="button"
        className="project-button"
        onClick={() => onOpen(index)}
        aria-label={`View larger photo: ${project.title}`}
      >
        <img
          src={`images/${project.image}`}
          alt={project.alt}
          className="project-image"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.classList.add('image-error');
          }}
        />

        <span className="project-view">View project ↗</span>

        <span className="project-caption">
          <span className="project-category">
            {String(index + 1).padStart(2, '0')} / {project.category}
          </span>
          <span className="project-title">{project.title}</span>
        </span>
      </button>
    </article>
  );
}

function Lightbox({ selectedIndex, onClose, onNavigate }) {
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);

  const project = projects[selectedIndex];

  useEffect(() => {
    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((selectedIndex + 1) % projects.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate(
          (selectedIndex - 1 + projects.length) % projects.length
        );
      } else if (event.key === 'Tab') {
        const focusable = document.querySelectorAll(
          '.lightbox button:not([disabled])'
        );

        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [selectedIndex, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Viewing ${project.title}`}
      onClick={onClose}
    >
      <button
        ref={closeRef}
        className="lightbox-close"
        type="button"
        onClick={onClose}
        aria-label="Close image viewer"
      >
        ×
      </button>

      <button
        type="button"
        className="lightbox-arrow lightbox-previous"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((selectedIndex - 1 + projects.length) % projects.length);
        }}
        aria-label="Previous project"
      >
        ‹
      </button>

      <div
        className="lightbox-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={`images/${project.image}`}
          alt={project.alt}
          className="lightbox-image"
        />

        <div className="lightbox-caption">
          <span>{project.category}</span>
          <p>{project.title}</p>
          <small>
            {String(selectedIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
          </small>
        </div>
      </div>

      <button
        type="button"
        className="lightbox-arrow lightbox-next"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate((selectedIndex + 1) % projects.length);
        }}
        aria-label="Next project"
      >
        ›
      </button>
    </div>
  );
}

function Work() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = React.useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const navigateLightbox = React.useCallback((index) => {
    setSelectedIndex(index);
  }, []);

  return (
    <section id="work" className="work-section section-padding">
      <div className="page-container">
        <SectionHeading
          eyebrow="Selected work"
          title={<>Made for <em>living.</em></>}
          description="A collection of kitchens, fitted cabinetry and interior projects crafted with care and attention to detail."
        />

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.image}
              project={project}
              index={index}
              onOpen={setSelectedIndex}
            />
          ))}
        </div>

        <div className="work-footer">
          <span>YOUR SPACE. YOUR IDEAS. OUR CRAFT.</span>
          <a href={catalog} target="_blank" rel="noreferrer">
            Explore more on WhatsApp ↗
          </a>
        </div>
      </div>

      {selectedIndex !== null && (
        <Lightbox
          selectedIndex={selectedIndex}
          onClose={closeLightbox}
          onNavigate={navigateLightbox}
        />
      )}
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="studio-section section-padding">
      <div className="page-container studio-grid">
        <div className="studio-image-wrap">
          <img
            src="images/kitchen-island.png"
            alt="Excel Kitchens fitted kitchen with island and integrated cabinetry"
            loading="lazy"
            className="studio-image"
          />
          <span className="studio-image-label">
            EXCEL KITCHENS / CRAFT & DETAIL
          </span>
        </div>

        <div className="studio-content">
          <p className="eyebrow">Creativity meets experience</p>

          <h2 className="section-title">
            Your ideas, shaped
            <br />
            into <em>everyday life.</em>
          </h2>

          <p>
            Every home has its own character. We take time to
            understand yours, then bring together layout, materials
            and fine details to create a space that feels natural
            from day one.
          </p>

          <p>
            Whether you're planning one room or imagining a wider
            interior refresh, we'll help you find a clear way forward.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="studio-link"
          >
            Meet your design partner <span>↗</span>
          </a>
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

          <h2>
            Let's make your space
            <br />
            <em>work beautifully.</em>
          </h2>

          <p>
            Have an idea in mind? We'd love to hear about it.
          </p>

          <a
            href={whatsapp}
            target="_blank"
            rel="noreferrer"
            className="button-primary contact-button"
          >
            Discuss your project <span>↗</span>
          </a>
        </div>
      </section>

      <footer id="contact" className="site-footer">
        <div className="page-container footer-grid">
          <div>
            <Brand footer />

            <p className="footer-description">
              Interior design and fitted furniture, thoughtfully
              made for your home.
            </p>
          </div>

          <div className="footer-contact">
            <p className="eyebrow">Let's talk</p>
            <h3>Have a project in mind?</h3>

            <p>
              Tell us what you have in mind and we'll help you
              plan the next step.
            </p>

            <div className="footer-links">
              <a href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp: +263 78 353 6565 ↗
              </a>

              <a href="mailto:extencia.ray@gmail.com">
                extencia.ray@gmail.com
              </a>

              <a href={catalog} target="_blank" rel="noreferrer">
                Browse our WhatsApp catalogue ↗
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="page-container">
            <span>© {new Date().getFullYear()} Excel Kitchens (Pvt) Ltd</span>
            <span>Creativity meets experience</span>
          </div>
        </div>
      </footer>
    </>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Work />
        <Studio />
      </main>
      <Contact />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
