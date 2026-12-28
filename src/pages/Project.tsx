import { Link } from 'react-router-dom';
import { topics } from '../data/portfolio';
import type { Topic } from '../data/portfolio';

export default function Project({ topic }: { topic: Topic }) {
  const next = topics[(topics.indexOf(topic) + 1) % topics.length];
  const image = topic.image;
  return (
    <article
      className={`project-page ${image ? 'project-feature' : 'project-collection'} topic-${topic.slug}`}
      aria-labelledby="project-title"
    >
      <nav className="project-navigation" aria-label="Work topics">
        <Link to="/work">
          <img
            className="theme-sensitive"
            src="/assets/chevron-left.svg"
            width="15"
            height="16"
            alt=""
          />
          All work
        </Link>
        <Link to={`/work/${next.slug}`}>
          {next.title}
          <img
            className="theme-sensitive"
            src="/assets/chevron-right.svg"
            width="15"
            height="16"
            alt=""
          />
        </Link>
      </nav>
      <h1 id="project-title">{topic.title}</h1>
      {topic.bullets && (
        <ul className="project-bullets">
          {topic.bullets.map((bullet) => (
            <li key={bullet}>
              <img
                className="theme-sensitive"
                src="/assets/bullet.svg"
                width="5"
                height="5"
                alt=""
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
      {topic.intro && <p className="project-intro">{topic.intro}</p>}
      <div className="project-sections">
        {topic.sections.map((section) => (
          <section key={section.title} className="project-section">
            <div className="project-section-heading">
              <h2>{section.title}</h2>
              {image && <p className="project-technologies">{section.technologies}</p>}
              {image && (
                <div className="project-image">
                  <img
                    className="theme-sensitive"
                    src={`/assets/${image.file}`}
                    width="234"
                    height="199.68"
                    alt={image.alt}
                  />
                </div>
              )}
            </div>
            <div className="project-section-body">
              {!image && <p className="project-technologies">{section.technologies}</p>}
              {section.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {section.resource && (
                <a
                  className="text-link project-resource"
                  href={section.resource.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {section.resource.label}
                </a>
              )}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
