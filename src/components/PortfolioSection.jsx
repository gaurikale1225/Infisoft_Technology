import React, { useMemo, useState } from 'react';
import { ExternalLink, Eye, Globe, X, ArrowRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolioData';
import './PortfolioSection.css';

function ProjectMockupCanvas({ project }) {
  return (
    <div
      className="portfolio-thumb-wrap"
      style={{ backgroundColor: project.palette.bg }}
    >
      <span className="portfolio-category-badge">{project.category}</span>

      <div className="portfolio-browser-mockup">
        <div className="portfolio-browser-bar">
          <div className="portfolio-browser-dots" aria-hidden="true">
            <span style={{ background: '#E98C75' }} />
            <span style={{ background: '#E7B64A' }} />
            <span style={{ background: '#75BDB5' }} />
          </div>
          <div className="portfolio-browser-url">{project.domain}</div>
        </div>

        <div className="p-3 d-flex flex-column justify-content-between flex-grow-1">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <span
              className="badge rounded-pill"
              style={{
                backgroundColor: project.palette.bg,
                color: project.palette.accent,
                fontSize: '0.68rem',
              }}
            >
              {project.tag}
            </span>
            <span
              style={{
                width: '28px',
                height: '8px',
                borderRadius: '99px',
                backgroundColor: project.palette.highlight,
              }}
            />
          </div>

          <div className="my-auto">
            <div
              className="fw-bold mb-1"
              style={{
                color: project.palette.accent,
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
              }}
            >
              {project.name}
            </div>
            <div className="d-flex gap-2 mt-2">
              <div
                className="rounded-2 flex-grow-1"
                style={{
                  height: '38px',
                  background: `linear-gradient(135deg, ${project.palette.accent}18, ${project.palette.highlight}26)`,
                }}
              />
              <div
                className="rounded-2"
                style={{
                  width: '42px',
                  height: '38px',
                  backgroundColor: project.palette.bg,
                }}
              />
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 mt-2">
            <span
              className="rounded-pill"
              style={{
                width: '48px',
                height: '7px',
                backgroundColor: project.palette.accent,
                opacity: 0.75,
              }}
            />
            <span
              className="rounded-pill"
              style={{
                width: '30px',
                height: '7px',
                backgroundColor: project.palette.highlight,
                opacity: 0.85,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="works" className="section-padding">
      <div className="container">
        <div className="row align-items-end mb-4 g-4">
          <div className="col-lg-7" data-aos="fade-up">
            <span className="section-eyebrow">OUR WORKS</span>
            <h2 className="section-heading">
              Some of Our <span className="teal-accent">Recent Work.</span>
            </h2>
            <p className="section-lead mb-0">
              Explore selected projects that showcase our approach to creating
              useful digital experiences and business solutions.
            </p>
          </div>
          <div className="col-lg-5 d-flex justify-content-lg-end" data-aos="fade-up">
            <div
              className="portfolio-filter-bar"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {PORTFOLIO_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  className={`portfolio-filter-btn ${
                    activeCategory === category ? 'active' : ''
                  }`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Asymmetric Masonry-Inspired Portfolio Grid */}
        <div className="row g-4 mt-1">
          {filteredProjects.map((project, idx) => {
            const isWide = activeCategory === 'All' && idx === 0;
            return (
              <div
                key={project.id}
                className={isWide ? 'col-lg-8' : 'col-md-6 col-lg-4'}
                data-aos="fade-up"
                data-aos-delay={(idx % 3) * 75}
              >
                <article className={`portfolio-card ${isWide ? 'featured' : ''}`}>
                  <ProjectMockupCanvas project={project} />

                  <div className="portfolio-body">
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                      <span
                        className="small fw-semibold"
                        style={{
                          color: 'var(--color-primary)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                        }}
                      >
                        {project.tag}
                      </span>
                    </div>
                    <h3 className="h5 fw-bold mb-1">{project.name}</h3>
                    <p className="small text-muted mb-0">{project.description}</p>

                    <div className="portfolio-actions">
                      <button
                        type="button"
                        className="btn btn-sm btn-link p-0 fw-semibold text-decoration-none d-inline-flex align-items-center gap-1"
                        style={{ color: 'var(--color-dark)' }}
                        onClick={() => setSelectedProject(project)}
                      >
                        <Eye size={15} />
                        Preview Details
                      </button>

                      {project.verifiedUrl ? (
                        <a
                          href={project.verifiedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm rounded-pill px-3 fw-semibold d-inline-flex align-items-center gap-1"
                          style={{
                            background: 'var(--color-primary-soft)',
                            color: 'var(--color-primary)',
                          }}
                        >
                          Visit Website
                          <ExternalLink size={13} />
                        </a>
                      ) : (
                        <span
                          className="small text-muted d-inline-flex align-items-center gap-1"
                          style={{ fontSize: '0.78rem' }}
                        >
                          <Globe size={13} />
                          Archived Client Showcase
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="portfolio-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="portfolio-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="position-relative">
              <ProjectMockupCanvas project={selectedProject} />
              <button
                type="button"
                className="btn btn-sm rounded-circle position-absolute top-0 end-0 m-3 p-2"
                style={{
                  background: 'var(--color-white)',
                  color: 'var(--color-dark)',
                  boxShadow: '0 6px 16px rgba(0,0,0,0.16)',
                }}
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-4">
              <span className="section-eyebrow mb-2">
                {selectedProject.category} · {selectedProject.tag}
              </span>
              <h3 id="portfolio-modal-title" className="h4 fw-bold mb-1">
                {selectedProject.name}
              </h3>
              <p className="small fw-semibold mb-3" style={{ color: 'var(--color-primary)' }}>
                {selectedProject.subtitle}
              </p>
              <p className="text-muted mb-4">{selectedProject.description}</p>

              <div className="d-flex flex-wrap gap-2 justify-content-between align-items-center pt-3 border-top">
                {selectedProject.verifiedUrl ? (
                  <a
                    href={selectedProject.verifiedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-teal"
                  >
                    Visit Website
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span className="small text-muted">
                    Domain ({selectedProject.domain}) is currently offline/archived.
                  </span>
                )}

                <a
                  href="#contact"
                  className="btn-ivory-outline"
                  onClick={() => setSelectedProject(null)}
                >
                  Discuss Similar Project
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
