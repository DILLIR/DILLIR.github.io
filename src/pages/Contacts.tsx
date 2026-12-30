import { FloatingLetter } from '../components/PixelArt';
import { contacts } from '../data/contacts';
import { usePageTitle } from '../hooks/usePageTitle';

export default function Contacts() {
  usePageTitle('Contacts');

  return (
    <section className="contact-page" aria-labelledby="contact-title">
      <div className="contact-copy">
        <h1 id="contact-title">Contacts</h1>
        <div className="contact-links">
          {contacts.map((contact) => (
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
