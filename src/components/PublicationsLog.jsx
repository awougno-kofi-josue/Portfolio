import { useLanguage } from '../i18n/LanguageContext.jsx'
import { SectionHeading } from './SectionHeading.jsx'
import { Reveal } from './Reveal.jsx'
import { Icon } from './icons/Icon.jsx'
import { links } from '../data/links.js'

export function PublicationsLog({ id, registerSection }) {
  const { t } = useLanguage()
  const pub = t.publications

  return (
    <section id={id} ref={registerSection} className="section">
      <SectionHeading index="06" title={pub.heading} />

      <div className="publication-head">
        <p className="section-intro">{pub.intro}</p>
        <a
          className="orcid-badge"
          href={links.orcid}
          target="_blank"
          rel="noreferrer"
          aria-label={`${pub.orcidLabel}: ${links.orcidId}`}
        >
          <Icon name="orcid" size={16} />
          <span className="orcid-badge-label">{pub.orcidLabel}</span>
          <span className="orcid-badge-id">{links.orcidId}</span>
        </a>
      </div>

      <div className="publication-list">
        {pub.entries.map((entry, i) => (
          <Reveal as="article" className="publication-card" key={entry.title} delay={i * 0.06}>
            <div className="pub-meta">
              <span className={`pub-type pub-type-${entry.type}`}>{entry.status}</span>
              <span className="pub-venue">{entry.venue}</span>
              <span className="pub-date">{entry.date}</span>
            </div>
            <span className="pub-field">{entry.field}</span>
            <h3 className="pub-title">{entry.title}</h3>
            <p className="pub-authors">{entry.authors}</p>
            <div className="pub-links">
              {entry.doiUrl ? (
                <a className="external-link" href={entry.doiUrl} target="_blank" rel="noreferrer">
                  DOI: {entry.doi}
                  <Icon name="arrowUpRight" size={14} />
                </a>
              ) : null}
              {entry.links.map((link) => (
                <a
                  className="external-link"
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                  <Icon name="arrowUpRight" size={14} />
                </a>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
