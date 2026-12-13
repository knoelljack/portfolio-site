'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ITEMS } from '@/lib/palette';
import { List, SearchRow } from './SearchList';
import { ContactView, ProjectView, StackView } from './Views';
import { useMobile, usePalette, type Palette } from './usePalette';

const GITHUB = 'https://github.com/knoelljack';
const LINKEDIN = 'https://www.linkedin.com/in/jackknoell/';

/**
 * The whole site: a headline over a palette that holds the work, the stack
 * and the contact form. One set of markup serves both layouts; the stylesheet
 * shows a phone the list or the detail, and a wider screen both side by side.
 */
export function Portfolio({ year }: { year: number }) {
  const palette = usePalette();
  const mobile = useMobile();

  return (
    <div id="top" className="page">
      <header className="site-header">
        <div className="brand">
          <a href="#top" className="brand-name">
            Jack Knoell
          </a>
          <p className="tagline">Front-end engineer based in California</p>
        </div>
        <nav className="site-nav" aria-label={mobile ? 'Shortcuts' : 'Elsewhere'}>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="nav-link elsewhere">
            GitHub
          </a>
          <a
            href={LINKEDIN}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link elsewhere"
          >
            LinkedIn
          </a>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="nav-link">
            Resume
          </a>
          <button type="button" className="nav-link" onClick={palette.goContact}>
            Contact
          </button>
        </nav>
      </header>

      <main className="main">
        <h1 className="headline">I build interfaces. And the systems behind them.</h1>
        <section
          className="card"
          aria-label="Portfolio"
          data-view={palette.view}
          data-returned={palette.returned || undefined}
        >
          <SearchRow palette={palette} mobile={mobile} />
          <div className="panes">
            <List palette={palette} mobile={mobile} />
            <Preview palette={palette} mobile={mobile} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <nav className="footer-nav" aria-label="Elsewhere">
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </nav>
        <p className="copyright">© {year} Jack Knoell</p>
      </footer>
    </div>
  );
}

function Preview({ palette, mobile }: { palette: Palette; mobile: boolean }) {
  const { sel, project, shown, after, back, next } = palette;
  const none = !shown.length;
  const current = ITEMS.find((i) => i.id === sel);

  return (
    <div className="preview">
      <div className="detail-bar">
        <button type="button" className="tap back" onClick={back}>
          <ChevronLeft size={18} strokeWidth={2} aria-hidden="true" />
          Back
        </button>
      </div>

      <div className="preview-body">
        {/* A phone moves focus to the title instead, which says the same. */}
        <p className="sr-only" role="status">
          {!mobile && !none && current ? `Showing ${current.label}` : ''}
        </p>
        <div className="preview-content" data-dim={none || undefined} inert={none}>
          {project ? (
            <ProjectView key={sel} project={project} />
          ) : sel === 'stack' ? (
            <StackView key={sel} />
          ) : (
            <ContactView key={sel} palette={palette} />
          )}
        </div>

        <nav className="detail-nav" aria-label="More">
          <button type="button" className="tap all-work" onClick={back}>
            All work
          </button>
          {after && (
            <button type="button" className="tap next" onClick={next}>
              <span className="next-word">Next</span>
              <span className="next-label">{after.label}</span>
              <ChevronRight
                className="next-chevron"
                size={14}
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </button>
          )}
        </nav>
      </div>
    </div>
  );
}
