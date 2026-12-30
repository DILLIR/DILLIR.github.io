import Terminal from '../components/Terminal';
import { usePageTitle } from '../hooks/usePageTitle';

export default function About() {
  usePageTitle('About');

  return (
    <section className="about-page" aria-labelledby="about-title">
      <div className="about-copy">
        <div className="about-intro">
          <p className="greeting">Hi, I’m</p>
          <h1 id="about-title">Yurii Soma</h1>
          <p className="occupation">I’m a software engineer.</p>
        </div>
        <div className="intro-rule" />
        <div className="biography">
          <p>
            I currently work at{' '}
            <a
              className="text-link"
              href="https://www.eset.com/int/"
              target="_blank"
              rel="noreferrer"
            >
              <strong>ESET</strong>
            </a>{' '}
            in Bratislava, Slovakia, where I build software that helps protect over a billion users
            from cyber threats.
          </p>
          <p>
            I design secure, practical software that solves real problems, using modern AI
            approaches and technologies suited to the task.
          </p>
          <p>
            Previously at Everlution Software, I helped UK clients build digital insurance platforms
            and present machine learning predictions to forecast neighborhood trends.
          </p>
        </div>
      </div>
      <div className="about-terminal">
        <Terminal />
      </div>
    </section>
  );
}
