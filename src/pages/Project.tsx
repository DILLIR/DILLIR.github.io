import { useParams } from 'react-router-dom';
import PageLink from '../components/PageLink';
import { projectDetails } from '../data/projects';
import { workTopics } from '../data/work';
import type { ProjectDetails } from '../data/projects';
import { usePageTitle } from '../hooks/usePageTitle';
import NotFound from './NotFound';

export default function Project() {
  const { slug } = useParams<'slug'>();
  const topic = workTopics.find((item) => item.slug === slug);
  usePageTitle(topic?.title ?? 'Page not found');

  if (!topic) return <NotFound />;

  const next = workTopics[(workTopics.indexOf(topic) + 1) % workTopics.length];
  const { image, bullets, intro, sections }: ProjectDetails = projectDetails[topic.slug];
  return (
    <article
      className={`project-page ${image ? 'project-feature' : 'project-collection'} topic-${topic.slug}`}
      aria-labelledby="project-title"
    >
      <nav className="project-navigation" aria-label="Work topics">
        <PageLink to="/work">
          <img
            className="theme-sensitive"
            src="/assets/chevron-left.svg"
            width="15"
            height="16"
            alt=""
          />
          All work
        </PageLink>
        <PageLink to={`/work/${next.slug}`}>
          {next.title}
          <img
            className="theme-sensitive"
            src="/assets/chevron-right.svg"
            width="15"
            height="16"
            alt=""
          />
        </PageLink>
      </nav>
      <h1 id="project-title">{topic.title}</h1>
      {bullets && (
        <ul className="project-bullets">
          {bullets.map((bullet) => (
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
      {intro && <p className="project-intro">{intro}</p>}
      <div className="project-sections">
        {sections.map((section) => (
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
