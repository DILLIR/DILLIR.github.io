import { FloatingLetter } from '../components/PixelArt';
import { contacts } from '../data/portfolio';

export default function Contacts() {
  const orderedContacts = [contacts[0], contacts[2], contacts[1]];
  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h1 id="contact-title">Contacts</h1>
        <div className="contact-links">
          {orderedContacts.map((contact) => (
            <a
              className={`contact-link ${contact.label.toLowerCase()}`}
              key={contact.label}
              href={contact.href}
              target={contact.external ? '_blank' : undefined}
              rel={contact.external ? 'noreferrer' : undefined}
            >
              <span className="contact-value">
                <span>{contact.text}</span>
                {contact.external && (
                  <img
                    className="theme-sensitive"
                    src="/assets/external-link.svg"
                    width="14.2241"
                    height="14.2241"
                    alt=" (opens in a new tab)"
                  />
                )}
              </span>
            </a>
          ))}
        </div>
      </div>
      <FloatingLetter />
    </section>
  );
}
