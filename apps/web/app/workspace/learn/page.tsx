import Link from 'next/link';

const learningResources = [
  {
    title: 'Learn first aid',
    description:
      'IFRC shares free online learning and guidance. For a certified course, contact your national Red Cross or Red Crescent society.',
    label: 'IFRC first-aid learning',
    href: 'https://www.ifrc.org/our-work/health-and-care/first-aid',
  },
  {
    title: 'Read the 2025 guidelines',
    description:
      'Evidence-based international guidance on first aid, resuscitation, and first-aid education.',
    label: 'IFRC guidelines',
    href: 'https://www.ifrc.org/document/ifrc-international-first-aid-resuscitation-and-education-guidelines-2025',
  },
  {
    title: 'Ask about local training',
    description:
      'Contact Kenya Red Cross directly to ask about available training and course requirements.',
    label: 'Kenya Red Cross contact',
    href: 'https://redcross.or.ke/contact-us/',
  },
];

export default function LearningPage() {
  return (
    <>
      <section className="module-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">LEARN & PREPARE</span>
          <h1>Practical learning</h1>
          <p>Start with trusted first-aid education and training from established providers.</p>
        </div>
      </section>

      <div className="resource-grid">
        {learningResources.map((resource) => (
          <article className="resource-card" key={resource.title}>
            <span className="workspace-eyebrow">LEARNING RESOURCE</span>
            <h2>{resource.title}</h2>
            <p>{resource.description}</p>
            <a href={resource.href} rel="noreferrer" target="_blank">
              {resource.label} <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>

      <aside className="learning-note">
        <strong>For urgent help, contact an emergency service directly.</strong>
        <Link href="/workspace/help">View official emergency contacts</Link>
      </aside>
    </>
  );
}
