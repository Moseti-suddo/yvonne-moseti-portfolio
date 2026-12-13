import { useEffect, useRef, useState, type FormEvent } from 'react'
import { portfolioContent, type Project, type ProjectCategory } from './content'
import './App.css'

type Web3FormsResult = {
  success: boolean
  message?: string
}

function getContactHref(contact: {
  label: string
  value: string
  href?: string
}): string | undefined {
  if (contact.href) {
    return contact.href
  }

  const value = contact.value.trim()

  if (contact.label === 'Email' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return `mailto:${value}`
  }

  return /^https?:\/\/\S+$/i.test(value) ? value : undefined
}

function isWeb3FormsResult(value: unknown): value is Web3FormsResult {
  return (
    typeof value === 'object' &&
    value !== null &&
    'success' in value &&
    typeof value.success === 'boolean' &&
    (!('message' in value) || typeof value.message === 'string')
  )
}

function ProjectArtifactLinks({ artifacts }: Pick<Project, 'artifacts'>) {
  return (
    <ul className="project-artifacts">
      {artifacts.map((artifact) => (
        <li key={artifact.href}>
          <a href={artifact.href} target="_blank" rel="noopener noreferrer">
            {artifact.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

const roleTitles = portfolioContent.roleTitles

function App() {
  const [isDark, setIsDark] = useState(true)
  const [roleIndex, setRoleIndex] = useState(0)
  const [roleText, setRoleText] = useState(roleTitles[0])
  const [isDeletingRole, setIsDeletingRole] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const projectDialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light'
  }, [isDark])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => {
      const shouldReduceMotion = mediaQuery.matches
      setPrefersReducedMotion(shouldReduceMotion)

      if (shouldReduceMotion) {
        setRoleText(roleTitles[roleIndex])
        setIsDeletingRole(false)
      }
    }

    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [roleIndex])

  useEffect(() => {
    if (prefersReducedMotion) {
      return
    }

    const currentRole = roleTitles[roleIndex]
    const delay = isDeletingRole
      ? roleText === ''
        ? 280
        : 48
      : roleText === currentRole
        ? 1300
        : 95

    const timeout = window.setTimeout(() => {
      if (isDeletingRole && roleText === '') {
        setRoleIndex((index) => (index + 1) % roleTitles.length)
        setIsDeletingRole(false)
      } else if (!isDeletingRole && roleText === currentRole) {
        setIsDeletingRole(true)
      } else if (isDeletingRole) {
        setRoleText((text) => text.slice(0, -1))
      } else {
        setRoleText(currentRole.slice(0, roleText.length + 1))
      }
    }, delay)

    return () => window.clearTimeout(timeout)
  }, [isDeletingRole, prefersReducedMotion, roleIndex, roleText])

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('.scroll-reveal')

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      return
    }

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            currentObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )

    document.documentElement.classList.add('scroll-reveals-ready')
    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('scroll-reveals-ready')
    }
  }, [prefersReducedMotion])

  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formStatus, setFormStatus] = useState('Fill out the form to send a message.')

  useEffect(() => {
    const dialog = projectDialogRef.current

    if (!dialog) {
      return
    }

    if (selectedProject && !dialog.open) {
      dialog.showModal()
    } else if (!selectedProject && dialog.open) {
      dialog.close()
    }
  }, [selectedProject])

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioContent.projects
      : portfolioContent.projects.filter((project) => project.category === activeFilter)
  const projectCategories = Array.from(
    new Set(portfolioContent.projects.map((project) => project.category)),
  )
  const emailContact = portfolioContent.contactLinks.find(
    (contact) => contact.label === 'Email',
  )
  const linkedinContact = portfolioContent.contactLinks.find(
    (contact) => contact.label === 'LinkedIn',
  )
  const emailHref = emailContact ? getContactHref(emailContact) : undefined
  const linkedinHref = linkedinContact ? getContactHref(linkedinContact) : undefined

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const form = event.currentTarget
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

    if (!accessKey) {
      setFormStatus('The contact form is not configured yet.')
      return
    }

    const formData = new FormData(form)
    formData.append('access_key', accessKey)
    setIsSubmitting(true)
    setFormStatus('Sending your message…')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      })
      const result: unknown = await response.json()

      if (!response.ok || !isWeb3FormsResult(result)) {
        throw new Error(
          isWeb3FormsResult(result)
            ? result.message || `The form service returned ${response.status}.`
            : `The form service returned an unexpected response (${response.status}).`,
        )
      }

      if (!result.success) {
        throw new Error(result.message || 'The form service could not send your message.')
      }

      setFormStatus('Message sent. Thank you!')
      form.reset()
    } catch (error) {
      setFormStatus(
        error instanceof Error
          ? `Message not sent: ${error.message}`
          : 'Message not sent. Please try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <svg
        className="network-trace"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <g className="network-trace-lines">
          <path
            id="network-trace-route"
            className="network-trace-path"
            d="M 90 170 L 260 250 L 420 195 L 575 285 L 745 225 L 910 305 L 1080 240 L 1260 320 L 1390 270"
          />
          <path
            className="network-trace-path"
            d="M 260 250 L 245 440 L 410 555 L 585 470 L 760 610 L 900 500 L 1085 600 L 1265 470 L 1380 590"
          />
          <path className="network-trace-path" d="M 420 195 L 410 555" />
          <path className="network-trace-path" d="M 575 285 L 585 470" />
          <path className="network-trace-path" d="M 745 225 L 760 610" />
          <path className="network-trace-path" d="M 910 305 L 900 500" />
          <path className="network-trace-path" d="M 1080 240 L 1085 600" />
          <path className="network-trace-path" d="M 1260 320 L 1265 470" />
          <path className="network-trace-path" d="M 90 170 L 110 390 L 245 440" />
        </g>
        <g className="network-trace-nodes">
          <circle cx="90" cy="170" r="3" />
          <circle cx="110" cy="390" r="3" />
          <circle cx="245" cy="440" r="3" />
          <circle cx="260" cy="250" r="3" />
          <circle cx="410" cy="555" r="3" />
          <circle cx="420" cy="195" r="3" />
          <circle cx="575" cy="285" r="3" />
          <circle cx="585" cy="470" r="3" />
          <circle cx="745" cy="225" r="3" />
          <circle cx="760" cy="610" r="3" />
          <circle cx="900" cy="500" r="3" />
          <circle cx="910" cy="305" r="3" />
          <circle cx="1080" cy="240" r="3" />
          <circle cx="1085" cy="600" r="3" />
          <circle cx="1260" cy="320" r="3" />
          <circle cx="1265" cy="470" r="3" />
          <circle cx="1380" cy="590" r="3" />
          <circle cx="1390" cy="270" r="3" />
        </g>
        <circle className="network-trace-signal" r="3.5">
          <animateMotion dur="42s" repeatCount="indefinite">
            <mpath href="#network-trace-route" />
          </animateMotion>
        </circle>
      </svg>
      <div className="site-header-shell">
        <header className="site-header">
          <a
            className="brand"
            href="#home"
            aria-label={`${portfolioContent.name} home`}
          >
            {portfolioContent.brand}
          </a>
          <nav aria-label="Main navigation">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#writeups">Write-ups</a>
            <a href="#background">Background</a>
            <a href="#cv">CV</a>
            <a href="#contact">Contact</a>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-pressed={isDark}
            onClick={() => setIsDark((current) => !current)}
          >
            {isDark ? 'Light mode' : 'Dark mode'}
          </button>
        </header>
      </div>

      <main>
      <section id="home" className="hero hero-intro">
        <div className="hero-profile">
          <div className="hero-heading">
            <p className="eyebrow">{portfolioContent.heroEyebrow}</p>
            <h1>{portfolioContent.name}</h1>
            <p className="hero-positioning">{portfolioContent.positioning}</p>
          </div>
          <div className="hero-copy">
            <p className="hero-roleline">
              <span className="role-typing" aria-hidden="true">
                {roleText}
                <span className="typing-caret" />
              </span>
              <span className="sr-only" aria-live="polite">
                Role: {roleTitles[roleIndex]}
              </span>
            </p>
            <div className="hero-actions">
              <a className="hero-action hero-action-primary" href="#projects">
                Explore my work
              </a>
              {emailHref && (
                <a className="hero-action" href={emailHref}>
                  Email me
                </a>
              )}
              {linkedinHref && (
                <a
                  className="hero-action"
                  href={linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="terminal-card" role="group" aria-label="Portfolio introduction terminal">
          <div className="terminal-bar" aria-hidden="true">
            <span className="terminal-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="terminal-label">portfolio</span>
          </div>
          <div className="terminal-content">
            <p className="terminal-command">
              <span className="terminal-prompt">
                {portfolioContent.terminal.username}@portfolio:~$
              </span>{' '}
              whoami
            </p>
            <p className="terminal-output">{portfolioContent.terminal.identity}</p>
            <p className="terminal-command">
              <span className="terminal-prompt">
                {portfolioContent.terminal.username}@portfolio:~$
              </span>{' '}
              focus
            </p>
            <p className="terminal-output">{portfolioContent.terminal.focus}</p>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-reveal">
        <h2>About</h2>
        <p>{portfolioContent.about}</p>
      </section>

      <section id="skills" className="scroll-reveal">
        <h2>Skills</h2>

      <div className="skill-groups">
        {portfolioContent.skills.map((group) => (
          <article key={group.title}>
            <h3>{group.title}</h3>
            <ul className="skill-list">
              {group.items.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </article>
        ))}
      </div>

      </section>

<section id="projects" className="scroll-reveal">
  <h2>{projectCategories.includes('Lab') ? 'Projects & Labs' : 'Projects'}</h2>

  {projectCategories.length > 1 && (
    <div className="project-filters" role="group" aria-label="Filter projects">
      {(['All', ...projectCategories] as const).map((filter) => (
        <button
          key={filter}
          className={`filter-button ${activeFilter === filter ? 'is-active' : ''}`}
          type="button"
          aria-pressed={activeFilter === filter}
          onClick={() => setActiveFilter(filter)}
        >
          {filter === 'Lab' ? 'Labs' : filter === 'Project' ? 'Projects' : 'All'}
        </button>
      ))}
    </div>
  )}

  <div className="project-list" aria-live="polite">
    {filteredProjects.map((project, index) => (
      <article className="project-card case-file-card" key={project.title}>
        <button
          className="project-preview"
          type="button"
          aria-haspopup="dialog"
          aria-controls="project-details"
          aria-labelledby={`project-preview-title-${index}`}
          aria-describedby={`project-preview-summary-${index}`}
          onClick={() => setSelectedProject(project)}
        >
          <span className="case-file-header">
            <span className="case-file-status" data-status={project.status}>
              <span aria-hidden="true" />
              {project.status}
            </span>
            {project.tags && project.tags.length > 0 && (
              <span className="case-file-tags">
                {project.tags.map((tag) => (
                  <span className="case-file-tag" key={tag}>{tag}</span>
                ))}
              </span>
            )}
            {(!project.tags || project.tags.length === 0) && (
              <span className="case-file-tags">
                <span className="case-file-tag">{project.category}</span>
              </span>
            )}
          </span>
          <span className="case-file-content">
            <span className="case-file-focus-label">{project.focusLabel}</span>
            <span
              className="project-preview-title"
              id={`project-preview-title-${index}`}
              role="heading"
              aria-level={3}
            >
              {project.title}
            </span>
            <span className="project-preview-summary" id={`project-preview-summary-${index}`}>
              {project.problem}
            </span>
            {!project.tools.startsWith('[') && (
              <span className="case-tools">
                <span>{project.tools}</span>
              </span>
            )}
            {project.track && (
              <span className="case-file-track">
                <span className="case-file-track-label">LEARNING TRACK</span>
                <span className="case-file-track-value">{project.track}</span>
              </span>
            )}
          </span>
          <span className="case-file-footer">
            <span className="case-file-action">
              VIEW DETAILS <span aria-hidden="true">↗</span>
            </span>
          </span>
        </button>
        <ProjectArtifactLinks artifacts={project.artifacts} />
      </article>
    ))}
  </div>
</section>

<dialog
  id="project-details"
  className="project-dialog"
  ref={projectDialogRef}
  aria-labelledby="project-dialog-title"
  onClose={() => setSelectedProject(null)}
  onCancel={(event) => {
    event.preventDefault()
    setSelectedProject(null)
  }}
  onKeyDown={(event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      setSelectedProject(null)
    }
  }}
  onClick={(event) => {
    if (event.target === event.currentTarget) {
      setSelectedProject(null)
    }
  }}
>
  {selectedProject && (
    <>
      <div className="project-dialog-header">
        <p className="eyebrow">{selectedProject.category.toUpperCase()}</p>
        <button
          className="dialog-close"
          type="button"
          autoFocus
          aria-label="Close project details"
          onClick={() => setSelectedProject(null)}
        >
          ×
        </button>
      </div>
      <h2 id="project-dialog-title">{selectedProject.title}</h2>
      {selectedProject.screenshot && (
        <div className="project-screenshot">
          <img
            src={selectedProject.screenshot.src}
            alt={selectedProject.screenshot.alt}
          />
        </div>
      )}
      <ProjectArtifactLinks artifacts={selectedProject.artifacts} />
      <dl>
        <div>
          <dt>Problem</dt>
          <dd>{selectedProject.problem}</dd>
        </div>
        <div>
          <dt>What I did</dt>
          <dd>{selectedProject.work}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{selectedProject.tools}</dd>
        </div>
        <div>
          <dt>Outcome</dt>
          <dd>{selectedProject.outcome}</dd>
        </div>
      </dl>
    </>
  )}
</dialog>

      <section id="writeups" className="scroll-reveal">
        <h2>Technical Write-ups</h2>
        <div className="writeup-list">
          {portfolioContent.writeups.map((writeup) => (
            <article className="writeup-card" key={writeup.title}>
              <p className="eyebrow">TECHNICAL WRITE-UP</p>
              <h3>{writeup.title}</h3>
              <p>{writeup.summary}</p>
              <ul className="skill-list" aria-label="Write-up topics">
                {writeup.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="background" className="scroll-reveal">
        <h2>Certifications &amp; Education</h2>
        <div className="background-groups">
          <article className="background-card">
            <h3>Certifications</h3>
            <ul className="background-list">
              {portfolioContent.certifications.map((certification) => (
                <li key={certification.name}>
                  <h4>{certification.name}</h4>
                  <p>{certification.provider}</p>
                  <span className="status-label">{certification.status}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="background-card">
            <h3>Education</h3>
            <ul className="background-list">
              {portfolioContent.education.map((entry) => (
                <li key={entry.program}>
                  <h4>{entry.program}</h4>
                  <p>{entry.institution}</p>
                  <p className="entry-period">{entry.period}</p>
                  <p>{entry.details}</p>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section id="cv" className="scroll-reveal">
        <h2>CV</h2>
        {portfolioContent.cv.fileAvailable ? (
          <a
            className="cv-link"
            href={portfolioContent.cv.path}
            download={portfolioContent.cv.downloadName}
          >
            Download my CV (PDF)
          </a>
        ) : (
          <p className="cv-placeholder">
            CV download placeholder. Add your PDF to the <code>public</code> folder,
            then update the CV settings in <code>src/content.ts</code> to enable the download.
          </p>
        )}
      </section>

<section id="contact" className="scroll-reveal">
  <h2>Contact</h2>
  <div className="contact-links">
    {portfolioContent.contactLinks.map((contact) => {
      const href = getContactHref(contact)
      const opensInNewWindow = href?.startsWith('http://') || href?.startsWith('https://')

      return href ? (
        <a
          className="contact-card contact-card-link"
          href={href}
          key={contact.label}
          target={opensInNewWindow ? '_blank' : undefined}
          title={href}
          rel={opensInNewWindow ? 'noopener noreferrer' : undefined}
        >
          <h3>{contact.label}</h3>
          <span className="contact-card-value">{contact.value}</span>
        </a>
      ) : (
        <article className="contact-card" key={contact.label}>
          <h3>{contact.label}</h3>
          <p className="contact-placeholder">{contact.value}</p>
        </article>
      )
    })}
  </div>

  <form
    className="contact-form"
    aria-describedby="contact-form-status"
    aria-busy={isSubmitting}
    onSubmit={handleContactSubmit}
  >
    <fieldset disabled={isSubmitting} aria-label="Contact form fields">
      <label htmlFor="contact-name">Name</label>
      <input
        id="contact-name"
        name="name"
        type="text"
        autoComplete="name"
        required
      />

      <label htmlFor="contact-email">Email</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autoComplete="email"
        required
      />

      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" name="message" rows={5} required />

      <button type="submit">
        {isSubmitting ? 'Sending…' : 'Send message'}
      </button>
    </fieldset>
  </form>

  <p id="contact-form-status" className="form-note" role="status" aria-live="polite">
    {formStatus}
  </p>
</section>
      </main>
      <footer className="site-footer">
        <p>Portfolio last updated {portfolioContent.lastUpdated}.</p>
      </footer>
    </>
  )
}

export default App