import contact from "../data/contact.json";
import "./ContactPage.css";

export function ContactPage() {
  return (
    <div className="contactPage">
      <header className="pageHead">
        <h1>Contact Details</h1>
        {/* <p className="muted">Neeche details <code className="inline">src/data/contact.json</code> se aati hain — file edit karke update karein.</p> */}
      </header>

      <div className="contactGrid">
        {contact.name ? (
          <div className="contactCard card contactCard--wide">
            <span className="contactCard__label">Name</span>
            <span className="contactCard__value">{contact.name}</span>
          </div>
        ) : null}
        <a className="contactCard card" href={`mailto:${contact.email}`}>
          <span className="contactCard__label">Email</span>
          <span className="contactCard__value">{contact.email}</span>
        </a>
        <div className="contactCard card">
          <span className="contactCard__label">Phone</span>
          <span className="contactCard__value">{contact.phone}</span>
        </div>
        <div className="contactCard card contactCard--wide">
          <span className="contactCard__label">Address</span>
          <span className="contactCard__value">{contact.address}</span>
        </div>
        {contact.linkedin ? (
          <a className="contactCard card" href={contact.linkedin} target="_blank" rel="noreferrer">
            <span className="contactCard__label">LinkedIn</span>
            <span className="contactCard__value" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z"/>
              </svg>
              sayyed-adil8600
            </span>
          </a>
        ) : null}
        {contact.github ? (
          <a className="contactCard card" href={contact.github} target="_blank" rel="noreferrer">
            <span className="contactCard__label">GitHub</span>
            <span className="contactCard__value" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              Sayyedadil414
            </span>
          </a>
        ) : null}
      </div>
    </div>
  );
}
