import Link from 'next/link';

export default function GetHelpPage() {
  return (
    <>
      <section className="module-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">DIRECT CONTACTS</span>
          <h1>Get help</h1>
          <p>Contact the relevant service directly if you need urgent assistance.</p>
        </div>
      </section>

      <div className="help-preview-notice" role="note">
        CivicWatch is not an emergency service. This site does not receive emergency calls, send
        reports to authorities, or dispatch responders.
      </div>

      <section className="help-contact-grid" aria-label="Official emergency contacts">
        <article className="help-contact-card">
          <span className="workspace-eyebrow">POLICE EMERGENCY</span>
          <h2>National Police Service</h2>
          <p>Official emergency hotlines listed by the National Police Service.</p>
          <div className="emergency-links">
            <a href="tel:999">Call 999</a>
            <a href="tel:112">Call 112</a>
            <a href="tel:911">Call 911</a>
          </div>
          <a
            className="help-source-link"
            href="https://nationalpolice.go.ke/sites/default/files/2026-11/NPS%20Handbook_2026_Email_Complete.pdf"
            rel="noreferrer"
            target="_blank"
          >
            National Police Service handbook (2026)
          </a>
        </article>

        <article className="help-contact-card">
          <span className="workspace-eyebrow">MEDICAL EMERGENCY</span>
          <h2>Ministry of Health</h2>
          <p>Emergency helplines published by the Ministry of Health.</p>
          <div className="emergency-links emergency-links-stacked">
            <a href="tel:719">Call 719</a>
            <a href="tel:+254729471414">Call 0729 471 414</a>
            <a href="tel:+254732353535">Call 0732 353 535</a>
          </div>
          <a
            className="help-source-link"
            href="https://health.go.ke/sites/default/files/2026-04/MoH%20Daily_%202%20April%202026.pdf"
            rel="noreferrer"
            target="_blank"
          >
            Ministry of Health notice (2 April 2026)
          </a>
        </article>
      </section>

      <p className="help-preview-footnote">
        These are direct links to public contacts, not CivicWatch partnerships or referrals. For
        non-urgent reporting, use only an approved reporting channel once one is available.
      </p>
      <Link className="help-back-link" href="/workspace">
        Back to the main choices
      </Link>
    </>
  );
}
