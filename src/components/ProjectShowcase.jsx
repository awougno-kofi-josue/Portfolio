import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { Icon } from './icons/Icon.jsx'

const filterKeys = ['all', 'fullstack', 'data', 'research']

export function ProjectShowcase({ id, registerSection }) {
  const { t } = useLanguage()
  const pr = t.projects
  const [filter, setFilter] = useState('all')

  const visibleItems = filter === 'all' ? pr.items : pr.items.filter((item) => item.category === filter)

  return (
    <section id={id} ref={registerSection} className="section section--band">
      <SectionHeading index="04" title={pr.heading} />
      <p className="section-intro project-intro">{pr.intro}</p>

      <div className="project-filters" role="group" aria-label={pr.filterLabel}>
        {filterKeys.map((key) => (
          <button
            key={key}
            type="button"
            className={`filter-btn ${filter === key ? 'active' : ''}`}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {pr.filters[key]}
          </button>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <p className="project-empty" role="status">
          {pr.empty}
        </p>
      ) : (
        <div className="project-grid">
          {visibleItems.map((item, i) => (
            <Reveal as="article" className="project-card" key={item.title} delay={i * 0.05}>
              <div className="project-card-head">
                <span className="project-domain">{item.domain}</span>
                <span className="project-category">{pr.filters[item.category]}</span>
              </div>
              <h3>{item.title}</h3>
              <p className="project-role">{item.role}</p>
              <p className="project-problem">{item.problem}</p>
              <div className="project-stack">
                <span className="eyebrow">{pr.stackLabel}</span>
                <span>{item.stack}</span>
              </div>
              <ul className="project-links">
                {item.links.map((link) => (
                  <li key={link.url}>
                    <a className="external-link" href={link.url} target="_blank" rel="noreferrer">
                      {link.label}
                      <Icon name="arrowUpRight" size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  )
}
