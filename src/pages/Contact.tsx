import { FloatingLetter } from '../components/PixelArt';
import { contacts, location } from '../data/portfolio';

export default function Contact({ variant }: { variant: 'a' | 'b' }) {
  const orderedContacts = variant === 'a' ? contacts : [contacts[0], contacts[2], contacts[1]];
  return <section className="contact-page" aria-labelledby="contact-title">
    <div className="contact-copy">
      <h1 id="contact-title">{variant === 'a' ? 'Get in touch' : 'Contact'}</h1>
      {variant === 'a' && <p className="contact-intro">Email is the easiest way to reach me.</p>}
      <div className="contact-links">
        {orderedContacts.map(contact => <a className={`contact-link ${contact.label.toLowerCase()}`} key={contact.label} href={contact.href} target={contact.external ? '_blank' : undefined} rel={contact.external ? 'noreferrer' : undefined}>
          {variant === 'a' && <span className="contact-label">{contact.label}</span>}
          <span className="contact-value"><span>{contact.text}</span>{contact.external && <img className="theme-sensitive" src="/assets/3e47d2be5aa61e53.svg" width="14.2241" height="14.2241" alt=" (opens in a new tab)" />}</span>
        </a>)}
      </div>
      {variant === 'a' && <p className="contact-location">{location}</p>}
    </div>
    {variant === 'b' && <FloatingLetter />}
  </section>;
}
