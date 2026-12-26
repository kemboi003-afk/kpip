import Link from 'next/link';
import { getPublicCopy } from '../../public-copy';
import { getPublicLocale } from '../../public-locale';

export default async function LearningPage() {
  const locale = await getPublicLocale();
  const t = getPublicCopy(locale).learn;
  const resourceLinks = [
    'https://www.ifrc.org/our-work/health-and-care/first-aid',
    'https://www.ifrc.org/document/ifrc-international-first-aid-resuscitation-and-education-guidelines-2025',
    'https://redcross.or.ke/contact-us/',
  ];
  return (
    <>
      <section className="module-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>
      </section>

      <div className="resource-grid">
        {t.resources.map((resource, index) => (
          <article className="resource-card" key={resource.title}>
            <span className="workspace-eyebrow">{t.resourceEyebrow}</span>
            <h2>{resource.title}</h2>
            <p>{resource.description}</p>
            <a href={resourceLinks[index]} rel="noreferrer" target="_blank">
              {resource.label} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <aside className="learning-note">
        <strong>{t.urgent}</strong>
        <Link href="/workspace/help">{t.contacts}</Link>
      </aside>
    </>
  );
}
