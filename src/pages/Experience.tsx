import { m } from 'motion/react';
import { experience } from '../data/experience';
import { PortableComputer } from '../components/PixelArt';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Experience() {
  usePageTitle('Experience');

  return (
    <section className="experience-page" aria-labelledby="experience-title">
      <div className="page-heading">
        <h1 id="experience-title">Experience</h1>
        <PortableComputer />
      </div>
      <div className="experience-list">
        {experience.map((job, i) => (
          <m.article
            className="experience-row"
            key={job.company}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.04 + i * 0.065, ease: 'easeOut' }}
          >
            <h2>
              {job.href ? (
                <a href={job.href} target="_blank" rel="noreferrer">
                  {job.company}
                </a>
              ) : (
                job.company
              )}
            </h2>
            <p className="job-role">{job.role}</p>
            <p className="job-date">{job.shortDate ?? job.date}</p>
            <p className="job-description">{job.description}</p>
          </m.article>
        ))}
      </div>
      <m.section
        className="education"
        aria-labelledby="education-title"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, delay: 0.4 }}
      >
        <h2 id="education-title">Education</h2>
        <div className="education-row">
          <h3>Bachelor of Computer Science</h3>
          <p className="education-school">Technical University of Košice</p>
          <p className="education-date">2022–2025</p>
        </div>
      </m.section>
    </section>
  );
}
