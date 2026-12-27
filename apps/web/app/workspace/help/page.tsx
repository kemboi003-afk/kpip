import Link from 'next/link';
import { getPublicCopy } from '../../public-copy';
import { getPublicLocale } from '../../public-locale';

export default async function GetHelpPage() {
  const locale = await getPublicLocale();
  const t = getPublicCopy(locale).help;

  return (
    <>
      <section className="module-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <div className="help-preview-notice" role="note">
        {t.notice}
      </div>

      <section className="help-contact-grid" aria-label={t.ariaLabel}>
        <article className="help-contact-card">
          <span className="workspace-eyebrow">{t.policeEyebrow}</span>
          <h2>{t.police}</h2>
          <p>{t.policeDescription}</p>
          <div className="emergency-links">
            {['999', '112', '911'].map((number) => (
              <a href={`tel:${number}`} key={number}>
                {t.call} {number}
              </a>
            ))}
          </div>
          <a
            className="help-source-link"
            href="https://nationalpolice.go.ke/sites/default/files/2026-11/NPS%20Handbook_2026_Email_Complete.pdf"
            rel="noreferrer"
            target="_blank"
          >
            {t.policeSource}
          </a>
        </article>

        <article className="help-contact-card">
          <span className="workspace-eyebrow">{t.medicalEyebrow}</span>
          <h2>{t.health}</h2>
          <p>{t.healthDescription}</p>
          <div className="emergency-links emergency-links-stacked">
            <a href="tel:719">{t.call} 719</a>
            <a href="tel:+254729471414">{t.call} 0729 471 414</a>
            <a href="tel:+254732353535">{t.call} 0732 353 535</a>
          </div>
          <a
            className="help-source-link"
            href="https://health.go.ke/sites/default/files/2026-04/MoH%20Daily_%202%20April%202026.pdf"
            rel="noreferrer"
            target="_blank"
          >
            {t.healthSource}
          </a>
        </article>
      </section>

      <p className="help-preview-footnote">{t.footnote}</p>
      <Link className="help-back-link" href="/workspace">
        {t.back}
      </Link>
    </>
  );
}
