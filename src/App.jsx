import { useState, useEffect } from 'react'
import { site } from './data'
import portrait from './assets/manav.png'
import imgBiopay from './assets/project-biopay.png'
import imgNvDental from './assets/project-nv-dental.png'
import imgCityLibrary from './assets/project-city-library.png'
import imgGhostwire from './assets/project-ghostwire.png'
import imgCosting from './assets/project-costing.png'

const projectPreviews = {
  biopay: imgBiopay,
  'nv-dental': imgNvDental,
  'city-library': imgCityLibrary,
  'ghostwire-chat': imgGhostwire,
  'costing-software': imgCosting,
}

const PROJECT_FILTERS = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'live', label: 'Live Apps', match: (p) => Boolean(p.isLive), hasDot: true },
  { id: 'enterprise', label: 'Enterprise', match: (p) => p.category === 'enterprise' },
  { id: 'consumer', label: 'Consumer', match: (p) => p.category === 'consumer' },
  { id: 'backend', label: 'APIs', match: (p) => p.category === 'backend' },
]

function ResumeLink({ href, filename, className, iconClass = 'bi bi-download', label = 'Download Resume' }) {
  return (
    <a href={href} className={className} download={filename}>
      <i className={iconClass} />
      <span>{label}</span>
    </a>
  )
}

export default function App() {
  const data = site
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const [projectFilter, setProjectFilter] = useState('all')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const copyEmail = () => {
    navigator.clipboard.writeText(data.email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2500)
  }

  const copyPhone = () => {
    navigator.clipboard.writeText(data.phoneRaw)
    setCopiedPhone(true)
    setTimeout(() => setCopiedPhone(false), 2500)
  }

  // Active section tracking on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'projects', 'about', 'experience', 'skills', 'contact']
      const scrollPos = window.scrollY + 200
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view')
          } else {
            entry.target.classList.remove('in-view')
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    const elements = document.querySelectorAll('.reveal')
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [projectFilter, data])

  const projects = data.projects || []
  const liveCount = projects.filter((p) => p.isLive).length
  const dynamicStats = [
    { value: String(liveCount), label: 'Live Deployed Apps' },
    { value: String(projects.length), label: 'Featured Projects' },
    { value: String((data.skills || []).length), label: 'Core Skill Domains' },
  ]

  // Filtered projects
  const activeFilterDef = PROJECT_FILTERS.find((f) => f.id === projectFilter) || PROJECT_FILTERS[0]
  const filteredProjects = projects.filter(activeFilterDef.match)

  return (
    <>
      {/* Navigation */}
      <nav className="site-nav">
        <div className="nav-container">
          <a href="#home" className="brand-link">
            <span>{data.fullName}</span>
            <span className="brand-badge">{data.currentRole ? data.currentRole.toUpperCase() : 'FREELANCER'}</span>
          </a>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            <i className={mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'} />
          </button>

          <ul className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <li>
              <a
                href="#projects"
                className={activeSection === 'projects' ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={activeSection === 'about' ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className={activeSection === 'experience' ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className={activeSection === 'skills' ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className={activeSection === 'contact' ? 'active' : ''}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="nav-actions d-none d-sm-flex">
            <ResumeLink
              href={data.resume}
              filename={data.resumeFilename}
              className="btn-secondary-custom btn-sm-custom"
              iconClass="bi bi-file-earmark-pdf"
              label="Resume"
            />
            <a href={`mailto:${data.email}`} className="btn-primary-custom btn-sm-custom">
              <i className="bi bi-envelope" />
              <span>Hire Me</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="hero-wrapper position-relative">
        <div className="container position-relative">
          <div className="row align-items-center g-4 g-lg-5">
            {/* Left Content */}
            <div className="col-lg-6">
              <h1 className="hero-title mt-0">
                {data.fullName}
              </h1>

              <div className="font-mono text-cyan mb-3 fs-5 fw-semibold">
                {data.title} <span className="text-muted-custom fw-normal">· {data.location}</span>
              </div>

              <p className="hero-subtitle mb-4">
                {data.intro}
              </p>

              {/* Action Buttons & Socials (Desktop) */}
              <div className="d-none d-lg-block">
                <div className="d-flex flex-wrap gap-3 mb-4">
                  <a href="#projects" className="btn-primary-custom">
                    <span>Explore Live Projects</span>
                    <i className="bi bi-arrow-right" />
                  </a>

                  <button onClick={copyEmail} className="btn-secondary-custom">
                    <i className={copiedEmail ? 'bi bi-check2 text-success' : 'bi bi-copy'} />
                    <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                  </button>

                  <ResumeLink
                    href={data.resume}
                    filename={data.resumeFilename}
                    className="btn-cyan-custom"
                  />
                </div>

                <div className="d-flex flex-wrap align-items-center gap-3 pt-2">
                  <div className="social-bar">
                    {(data.socials || []).map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        className="social-icon-btn"
                        target={s.url.startsWith('http') ? '_blank' : '_self'}
                        rel="noreferrer"
                        aria-label={s.label}
                        title={s.label}
                      >
                        <i className={`bi ${s.icon}`} />
                      </a>
                    ))}
                  </div>

                  <div className="font-mono text-muted-custom" style={{ fontSize: '0.82rem' }}>
                    <a href={`tel:${data.phoneRaw || data.phone}`} className="text-decoration-none text-muted-custom hover-white me-2">
                      <i className="bi bi-telephone text-cyan me-1" />
                      {data.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hero Photo */}
            <div className="col-lg-6 d-flex flex-column align-items-center">
              <div className="hero-photo-frameless">
                <img src={portrait} alt={data.fullName} className="hero-photo-img-clean" />
              </div>

              {/* Action Buttons & Socials (Mobile) */}
              <div className="d-lg-none mt-4 w-100">
                <div className="d-flex flex-wrap gap-2 mb-3 justify-content-center">
                  <a href="#projects" className="btn-primary-custom flex-grow-1 text-center">
                    <span>Explore Live Projects</span>
                    <i className="bi bi-arrow-right ms-1" />
                  </a>

                  <button onClick={copyEmail} className="btn-secondary-custom flex-grow-1">
                    <i className={copiedEmail ? 'bi bi-check2 text-success' : 'bi bi-copy'} />
                    <span>{copiedEmail ? 'Email Copied!' : 'Copy Email'}</span>
                  </button>

                  <ResumeLink
                    href={data.resume}
                    filename={data.resumeFilename}
                    className="btn-cyan-custom flex-grow-1 text-center"
                  />
                </div>

                <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 pt-2">
                  <div className="social-bar">
                    {(data.socials || []).map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        className="social-icon-btn"
                        target={s.url.startsWith('http') ? '_blank' : '_self'}
                        rel="noreferrer"
                        aria-label={s.label}
                        title={s.label}
                      >
                        <i className={`bi ${s.icon}`} />
                      </a>
                    ))}
                  </div>

                  <div className="font-mono text-muted-custom" style={{ fontSize: '0.82rem' }}>
                    <a href={`tel:${data.phoneRaw || data.phone}`} className="text-decoration-none text-muted-custom hover-white">
                      <i className="bi bi-telephone text-cyan me-1" />
                      {data.phone}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Metrics Row */}
      <section className="stats-banner">
        <div className="container">
          <div className="row g-4">
            {dynamicStats.map((st, idx) => (
              <div className={`col-md-4 reveal reveal-delay-${idx + 1}`} key={st.label}>
                <div className="stat-item">
                  <div className="stat-value">{st.value}</div>
                  <div className="stat-label">{st.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main>
        {/* Projects Section */}
        <section id="projects" className="section-block container">
          <div className="reveal">
            <span className="section-label">
              <i className="bi bi-laptop" />
              <span>Portfolio</span>
            </span>
            <h2 className="section-heading mb-4">Featured Projects</h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="project-filter-bar reveal reveal-delay-1 mb-4">
            {PROJECT_FILTERS.map((f) => {
              const count = projects.filter(f.match).length
              if (count === 0 && f.id !== 'all') return null
              return (
                <button
                  key={f.id}
                  className={`filter-tab-btn ${projectFilter === f.id ? 'active' : ''}`}
                  onClick={() => setProjectFilter(f.id)}
                >
                  {f.hasDot && (
                    <span className="status-dot d-inline-block me-1" style={{ width: 6, height: 6 }} />
                  )}
                  {f.label} ({count})
                </button>
              )
            })}
          </div>

          {/* Project Grid */}
          <div className="row g-4">
            {filteredProjects.map((p, idx) => (
              <div className={`col-lg-4 col-md-6 reveal reveal-delay-${(idx % 3) + 1}`} key={p.id}>
                <div className="project-card">
                  <div>
                    {/* Browser Mockup Preview */}
                    {projectPreviews[p.id] ? (
                      <div className="project-preview-frame mb-3">
                        <div className="project-preview-bar">
                          <span className="dot dot-red" />
                          <span className="dot dot-yellow" />
                          <span className="dot dot-green" />
                          <span className="project-preview-url font-mono">
                            {(p.url || '').replace('https://', '')}
                          </span>
                        </div>
                        <div className="project-preview-img-wrap">
                          <img
                            src={projectPreviews[p.id]}
                            alt={`${p.title} preview`}
                            className="project-preview-img"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="project-preview-frame mb-3 font-mono">
                        <div className="project-preview-bar">
                          <span className="dot dot-red" />
                          <span className="dot dot-yellow" />
                          <span className="dot dot-green" />
                          <span className="project-preview-url">{p.title}</span>
                        </div>
                        <div className="project-preview-code">
                          {(p.previewLines || []).map((line, lineIdx) => (
                            <div
                              key={lineIdx}
                              className={line.className}
                              style={lineIdx === 2 ? { fontSize: '0.72rem' } : undefined}
                            >
                              {line.text}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="project-top-meta">
                      {p.isLive ? (
                        <span className="live-badge">
                          <span className="live-badge-dot" />
                          <span>LIVE</span>
                        </span>
                      ) : (
                        <span className="brand-badge">{p.badge}</span>
                      )}

                      <span className="font-mono text-muted-custom" style={{ fontSize: '0.72rem' }}>
                        {(p.category || 'PROJECT').toUpperCase()}
                      </span>
                    </div>

                    <h3 className="project-title">{p.title}</h3>
                    <p className="project-description mb-3">{p.description}</p>
                  </div>

                  <div>
                    <div className="project-tags mb-3">
                      {(p.tags || []).map((t) => (
                        <span className="tech-tag" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    {((p.isLive && p.url) || p.github) && (
                      <div className="project-actions pt-2">
                        {p.isLive && p.url && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noreferrer"
                            className="launch-btn"
                            title="Open Live Web Application"
                          >
                            <span>Live App</span>
                            <i className="bi bi-box-arrow-up-right" />
                          </a>
                        )}

                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noreferrer"
                            className="github-btn"
                            title="View Source on GitHub"
                          >
                            <i className="bi bi-github" />
                            <span>Code</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-block container">
          <div className="reveal">
            <span className="section-label">
              <i className="bi bi-person-badge" />
              <span>About</span>
            </span>
            <h2 className="section-heading mb-4">Background</h2>
          </div>

          <div className="row g-4">
            <div className="col-lg-8 reveal">
              <div className="about-content-card h-100 d-flex flex-column justify-content-center">
                {(data.about || []).map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? 'text-white fs-5 mb-3 fw-semibold'
                        : `text-muted-custom ${idx === (data.about || []).length - 1 ? 'mb-0' : 'mb-3'}`
                    }
                    style={idx === 0 ? { lineHeight: 1.5 } : { lineHeight: 1.7, fontSize: '0.98rem' }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="col-lg-4 reveal reveal-delay-1">
              <div className="about-content-card h-100 d-flex flex-column justify-content-center">
                <div className="fact-row py-2">
                  <i className="bi bi-briefcase fact-icon" />
                  <div>
                    <div className="text-white fw-semibold" style={{ fontSize: '0.9rem' }}>Role</div>
                    <div className="font-mono text-cyan" style={{ fontSize: '0.8rem' }}>
                      {data.roleSummary || data.currentRole || 'Full Stack Developer'}
                    </div>
                  </div>
                </div>
                <div className="fact-row py-2">
                  <i className="bi bi-geo-alt fact-icon" />
                  <div>
                    <div className="text-white fw-semibold" style={{ fontSize: '0.9rem' }}>Location</div>
                    <div className="text-muted-custom" style={{ fontSize: '0.8rem' }}>{data.location}</div>
                  </div>
                </div>
                <div className="fact-row py-2">
                  <i className="bi bi-mortarboard fact-icon" />
                  <div>
                    <div className="text-white fw-semibold" style={{ fontSize: '0.9rem' }}>Education</div>
                    <div className="text-muted-custom" style={{ fontSize: '0.8rem' }}>MCA (Pursuing) · BCA 76%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience & Engineering Log */}
        <section id="experience" className="section-block container">
          <div className="reveal">
            <span className="section-label">
              <i className="bi bi-briefcase" />
              <span>Milestones</span>
            </span>
            <h2 className="section-heading mb-4">Experience & Education</h2>
          </div>

          <div className="row g-4">
            <div className="col-lg-8">
              <div className="timeline-track">
                {(data.experience || []).map((exp, idx) => (
                  <div className={`timeline-entry reveal ${idx > 0 ? `reveal-delay-${idx}` : ''}`} key={exp.company}>
                    <div className="timeline-node" />
                    <div
                      className="timeline-card"
                      style={exp.isCurrent ? { borderColor: 'rgba(56, 189, 248, 0.35)' } : undefined}
                    >
                      <div className="timeline-header">
                        <div className={`timeline-role ${exp.isCurrent ? 'text-cyan' : ''}`}>{exp.role}</div>
                        <div className="timeline-period">{exp.period}</div>
                      </div>
                      <div className="timeline-company">
                        <span className="text-white fw-semibold">{exp.company}</span> · {exp.location}
                      </div>
                      <ul className="timeline-bullets mb-0">
                        {(exp.bullets || []).map((b, bIdx) => (
                          <li key={bIdx}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Certifications Sidebar */}
            <div className="col-lg-4">
              <div className="about-card mb-4 reveal">
                <h3 className="h6 fw-bold text-white mb-3">
                  <i className="bi bi-mortarboard text-cyan me-2" />
                  Education
                </h3>

                {(data.education || []).map((edu, idx) => (
                  <div className="fact-row py-2" key={idx}>
                    <div>
                      <div className="text-white fw-semibold" style={{ fontSize: '0.88rem' }}>{edu.degree}</div>
                      <div className="text-muted-custom" style={{ fontSize: '0.8rem' }}>{edu.institution} ({edu.period})</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="about-card reveal reveal-delay-1">
                <h3 className="h6 fw-bold text-white mb-3">
                  <i className="bi bi-award text-cyan me-2" />
                  Certifications
                </h3>

                {(data.certifications || []).map((cert, idx) => (
                  <div className="fact-row py-2" key={idx}>
                    <div>
                      <div className="text-white fw-semibold" style={{ fontSize: '0.88rem' }}>{cert.title}</div>
                      <div className="font-mono text-cyan" style={{ fontSize: '0.75rem' }}>{cert.issuer}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-block container">
          <div className="reveal">
            <span className="section-label">
              <i className="bi bi-cpu" />
              <span>Skills</span>
            </span>
            <h2 className="section-heading mb-4">Core Competencies</h2>
          </div>

          <div className="row g-4 justify-content-center">
            {(data.skills || []).map((s, idx) => (
              <div className={`col-md-6 col-lg-4 reveal reveal-delay-${(idx % 4) + 1}`} key={s.category}>
                <div className="skill-card">
                  <div className="skill-icon-wrap">
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <h3 className="skill-category-title mb-2">{s.category}</h3>
                  <div className="skill-pills">
                    {(s.items || []).map((item) => (
                      <span className="skill-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section-block container">
          <div className="contact-box text-center reveal">
            <span className="section-label mx-auto">
              <i className="bi bi-chat-left-dots" />
              <span>Contact</span>
            </span>
            <h2 className="section-heading mt-2">Get in Touch</h2>
            <p className="text-muted-custom fs-5 mx-auto mb-4" style={{ maxWidth: '520px' }}>
              Have an open role, project, or need custom software built? Feel free to reach out directly.
            </p>

            {/* Direct Contact Cards Grid */}
            <div className="contact-channels-grid">
              {/* Email */}
              <div className="contact-channel-card reveal reveal-delay-1">
                <div className="contact-channel-icon">
                  <i className="bi bi-envelope-fill" />
                </div>
                <div className="contact-channel-label">Email</div>
                <div className="contact-channel-value mb-3">{data.email}</div>
                <div className="d-flex gap-2 w-100">
                  <a href={`mailto:${data.email}`} className="btn-primary-custom btn-sm-custom flex-grow-1">
                    Send Email
                  </a>
                  <button onClick={copyEmail} className="btn-secondary-custom btn-sm-custom">
                    <i className={copiedEmail ? 'bi bi-check2 text-success' : 'bi bi-copy'} />
                  </button>
                </div>
              </div>

              {/* Phone / WhatsApp */}
              <div className="contact-channel-card reveal reveal-delay-2">
                <div className="contact-channel-icon">
                  <i className="bi bi-telephone-fill" />
                </div>
                <div className="contact-channel-label">Phone / WhatsApp</div>
                <div className="contact-channel-value mb-3">{data.phone}</div>
                <div className="d-flex gap-2 w-100">
                  <a href={`tel:${data.phoneRaw || data.phone}`} className="btn-primary-custom btn-sm-custom flex-grow-1">
                    Call Now
                  </a>
                  <button onClick={copyPhone} className="btn-secondary-custom btn-sm-custom">
                    <i className={copiedPhone ? 'bi bi-check2 text-success' : 'bi bi-copy'} />
                  </button>
                </div>
              </div>

              {/* LinkedIn */}
              <a
                href={data.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-card reveal reveal-delay-3"
              >
                <div className="contact-channel-icon">
                  <i className="bi bi-linkedin" />
                </div>
                <div className="contact-channel-label">LinkedIn</div>
                <div className="contact-channel-value mb-3">manav-singh</div>
                <span className="btn-cyan-custom btn-sm-custom w-100">
                  Connect on LinkedIn ↗
                </span>
              </a>

              {/* GitHub */}
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="contact-channel-card reveal reveal-delay-4"
              >
                <div className="contact-channel-icon">
                  <i className="bi bi-github" />
                </div>
                <div className="contact-channel-label">GitHub</div>
                <div className="contact-channel-value mb-3">ficusreligiosa</div>
                <span className="btn-secondary-custom btn-sm-custom w-100">
                  View Repos ↗
                </span>
              </a>
            </div>

            {/* Resume Button */}
            <div className="mt-4">
              <ResumeLink
                href={data.resume}
                filename={data.resumeFilename}
                className="btn-cyan-custom"
                iconClass="bi bi-file-earmark-pdf me-2"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <span>© {new Date().getFullYear()} {data.fullName}. Freelance Software Engineer.</span>
          </div>

          <div className="d-flex flex-wrap gap-2 gap-sm-4 font-mono text-muted-custom" style={{ fontSize: '0.8rem' }}>
            <span>{data.location}</span>
            <span className="d-none d-sm-inline">·</span>
            <a href={`mailto:${data.email}`} className="text-muted-custom text-decoration-none">
              {data.email}
            </a>
            <span className="d-none d-sm-inline">·</span>
            <a href={`tel:${data.phoneRaw || data.phone}`} className="text-muted-custom text-decoration-none">
              {data.phone}
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
