import Link from 'next/link';
import { getCommunityReports } from './community-reports';
import { workspaceModules } from './modules';

export async function AdminOverview() {
  const reports = await getCommunityReports();

  return (
    <div className="admin-data-overview">
      <section className="workspace-heading admin-heading">
        <div>
          <span className="workspace-eyebrow">ANALYST WORKSPACE</span>
          <h1>Admin modules</h1>
        </div>
      </section>

      <section className="module-index" aria-labelledby="admin-module-index-heading">
        <div className="section-heading-workspace">
          <div>
            <span className="workspace-eyebrow">CIVICWATCH WORKSPACE</span>
            <h2 id="admin-module-index-heading">All platform modules</h2>
          </div>
          <p>Open a module to review its purpose, workflow and safeguards.</p>
        </div>
        <div className="module-index-grid">
          {workspaceModules
            .filter((module) => module.slug !== 'dashboard')
            .map((module, index) => (
              <Link className="module-index-card" href={`/admin/${module.slug}`} key={module.slug}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <strong>{module.title}</strong>
                  <small>{module.description}</small>
                </div>
                <b aria-hidden="true">↗</b>
              </Link>
            ))}
          <Link className="module-index-card" href="/admin/analytics">
            <span>12</span>
            <div>
              <strong>Report analytics</strong>
              <small>Review submitted report summaries when the report service is connected.</small>
            </div>
            <b aria-hidden="true">↗</b>
          </Link>
        </div>
      </section>

      {!reports && (
        <p className="admin-data-empty" role="status">
          Report summaries are unavailable because the report service is not connected to this
          deployment.
        </p>
      )}
    </div>
  );
}
