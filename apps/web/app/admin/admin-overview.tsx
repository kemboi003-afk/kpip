import Link from 'next/link';

const overviewLinks = [
  {
    href: '/admin/reports',
    label: '01 / INTAKE',
    title: 'Public report queue',
    detail: 'Review fictional public report previews and their review state.',
  },
  {
    href: '/admin/incidents',
    label: '02 / RECORDS',
    title: 'Incident records',
    detail: 'Keep reviewed incident records linked to source reports.',
  },
  {
    href: '/admin/verification',
    label: '03 / VERIFICATION',
    title: 'Verification review',
    detail: 'Record corroboration, contradictions and uncertainty for review.',
  },
];

export function AdminOverview() {
  return (
    <>
      <section className="workspace-heading admin-heading">
        <div>
          <span className="workspace-eyebrow">ANALYST WORKSPACE</span>
          <h1>Review public reports</h1>
        </div>
        <p>
          Start with the public report queue, then move a reviewed report into incident or
          verification workflows.
        </p>
      </section>

      <section className="admin-console-status" aria-label="Workspace status">
        <div>
          <span>MODE</span>
          <strong>Preview</strong>
        </div>
        <div>
          <span>LIVE DATA</span>
          <strong>None</strong>
        </div>
        <div>
          <span>PRIMARY QUEUE</span>
          <strong>Public report previews</strong>
        </div>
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
            The public report queue, incident records and verification workflows are not connected
            to live data. Do not enter real or sensitive information.
          </p>
        </div>
        <span className="hotspot-status-label">PREVIEW ONLY</span>
      </section>
    </>
  );
}
