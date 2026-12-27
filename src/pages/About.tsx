import Skyline from '../components/Skyline';
import Terminal from '../components/Terminal';

export default function About({ variant }: { variant: 'a' | 'b' }) {
  return <section className="about-page" aria-labelledby="about-title">
    <div className="about-copy">
      <div className="about-intro">
        <p className="greeting">Hi, I’m</p>
        <h1 id="about-title">Yurii Soma</h1>
        <p className="occupation">I’m a software engineer.</p>
      </div>
      {variant === 'b' && <div className="intro-rule" />}
      <div className="biography">
        <p>I currently work at <a className="text-link" href="https://www.eset.com/int/" target="_blank" rel="noreferrer">ESET</a>, where I help protect over a billion<br className="desktop-break" /> users from cyber threats.</p>
        <p>I design for security from the start. I use AI agents to automate<br className="desktop-break" /> routine tasks and test changes as I develop software.</p>
        <p>Previously at Everlution Software, I helped UK clients build digital<br className="desktop-break" /> platforms and use machine learning to forecast neighborhood trends.</p>
      </div>
    </div>
    {variant === 'a' ? <Skyline /> : <div className="about-terminal"><Terminal /></div>}
  </section>;
}
