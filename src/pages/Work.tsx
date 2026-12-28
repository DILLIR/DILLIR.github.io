import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { topics } from '../data/portfolio';

export default function Work() {
  return (
    <section className="work-page" aria-labelledby="work-title">
      <div className="page-heading">
        <h1 id="work-title">Work</h1>
        <img
          className="briefcase-art theme-sensitive"
          src="/assets/briefcase.svg"
          width="104"
          height="90"
          alt="Pixel briefcase"
        />
      </div>
      <div className="work-list">
        {topics.map((topic, i) => (
          <motion.div
            key={topic.slug}
            initial={{ opacity: 0, y: 7 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.035, ease: 'easeOut' }}
          >
            <Link className="work-row" to={`/work/${topic.slug}`}>
              <h2>{topic.title}</h2>
              <p>
                {topic.summary[0]}
                <br className="desktop-break" /> {topic.summary[1]}
              </p>
              <img
                className="row-arrow theme-sensitive"
                src="/assets/chevron-right.svg"
                width="15"
                height="16"
                alt=""
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
