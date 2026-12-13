import Link from 'next/link';

const overviewLinks = [
  {
    href: '/admin/reports',
    label: '01 / INTAKE',
    title: 'Screen community reports',
    detail: 'Review the incoming report lifecycle and safe screening steps.',
  },
  {
    href: '/admin/incidents',
    label: '02 / RECORDS',
    title: 'Create incident records',
    detail: 'Keep reviewed incident records linked to source reports.',
  },
  {
    href: '/admin/verification',
    label: '03 / VERIFICATION',
    title: 'Assess sources and evidence',
    detail: 'Record corroboration, contradictions and uncertainty for review.',
  },
];

export function AdminOverview() {
  return (
    <>
      <section className="workspace-heading admin-heading">
        <div>
          <span className="workspace-eyebrow">ADMINISTRATOR PREVIEW</span>
          <h1>A clear path from report to insight.</h1>
        </div>
        <p>
          Follow how a future, approved community submission would be screened, reviewed and
          summarized.
        </p>
      </section>

      <section className="admin-access-notice" aria-label="Access and data notice">
        <strong>Prototype access is not protected</strong>
        <p>
          Sign-in and role checks are not configured. This preview contains no live reports, user
          accounts, or administrative controls. Do not enter real or sensitive information.
        </p>
      </section>

      <section className="admin-overview-grid" aria-label="Community data workflow screens">
        {overviewLinks.map((item) => (
          <Link className="admin-overview-card" href={item.href} key={item.href}>
            <span>{item.label}</span>
            <strong>{item.title}</strong>
            <small>{item.detail}</small>
          </Link>
        ))}
      </section>

      <section className="hotspot-status" aria-labelledby="admin-data-heading">
        <div>
          <span className="workspace-eyebrow">DATA STATUS</span>
          <h2 id="admin-data-heading">No incident data is connected</h2>
          <p>
            Community report intake, incident record review and verification are not connected. No
            real report, GPS location, hotspot or response data is available in this preview.
          </p>
        </div>
        <span className="hotspot-status-label">PREVIEW ONLY</span>
      </section>
    </>
  );
}
