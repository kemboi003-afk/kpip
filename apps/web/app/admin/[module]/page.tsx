import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AdminOverview } from '../admin-overview';
import { ReportQueuePreview } from '../report-queue-preview';
import { workspaceModules } from '../modules';
import { SyntheticMapPreview } from '../../workspace/synthetic-map-preview';

export const dynamicParams = false;

export function generateStaticParams() {
  return workspaceModules.map(({ slug }) => ({ module: slug }));
}

export default async function AdminModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module: slug } = await params;
  const moduleInfo = workspaceModules.find((item) => item.slug === slug);
  if (!moduleInfo) notFound();
  if (moduleInfo.slug === 'dashboard') return <AdminOverview />;

  const index = workspaceModules.findIndex((item) => item.slug === moduleInfo.slug);
  const nextModule = workspaceModules[(index + 1) % workspaceModules.length]!;

  if (moduleInfo.slug === 'reports') {
    return (
      <>
        <section className="module-page-intro task-admin-intro">
          <div className="module-page-heading">
            <span className="workspace-eyebrow">PUBLIC REPORT INTAKE</span>
            <h1>Public report queue</h1>
            <p>
              Review fictional reports submitted through the public concern preview. This is a
              demonstration, not a live intake channel.
            </p>
          </div>
        </section>

        <div className="task-admin-workspace">
          <ReportQueuePreview />
          <aside className="task-admin-context" aria-labelledby="task-admin-context-heading">
            <span className="workspace-eyebrow">REVIEW CONTEXT</span>
            <h2 id="task-admin-context-heading">Keep the report separate from the conclusion</h2>
            <ol>
              <li>
                <span>01</span>
                <strong>Check safety and identifying detail</strong>
              </li>
              <li>
                <span>02</span>
                <strong>Keep the source and report distinct</strong>
              </li>
              <li>
                <span>03</span>
                <strong>Route for human verification</strong>
              </li>
            </ol>
          </aside>
        </div>

        <div className="module-page-footer">
          <span>
            Only synthetic examples and temporary browser-session previews appear here. Nothing is
            sent or persisted.
          </span>
          <Link href={`/admin/${nextModule.slug}`}>
            Next: {nextModule.shortName} <b aria-hidden="true">-&gt;</b>
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="module-page-intro">
        <div className="module-page-heading">
          <span className="workspace-eyebrow">{moduleInfo.eyebrow}</span>
          <h1>{moduleInfo.title}</h1>
          <p>{moduleInfo.description}</p>
        </div>
        <figure className="module-photo">
          <Image
            src={moduleInfo.photo.src}
            alt={moduleInfo.photo.alt}
            fill
            fetchPriority="high"
            loading="eager"
            sizes="(max-width: 680px) 100vw, 220px"
          />
          <figcaption>{moduleInfo.photo.caption}</figcaption>
        </figure>
      </section>

      {moduleInfo.slug === 'reports' && <ReportQueuePreview />}

      {moduleInfo.slug === 'area-analysis' && (
        <section className="admin-synthetic-map-section" aria-label="Synthetic map preview">
          <p>
            Prototype only. Future maps must use reviewed, aggregated records and approved
            boundaries.
          </p>
          <SyntheticMapPreview />
        </section>
      )}

      <section className="module-purpose-grid">
        <article className="module-purpose-card">
          <span className="workspace-eyebrow">WHY IT EXISTS</span>
          <h2>{moduleInfo.purpose}</h2>
        </article>
        <article className="module-role-card">
          <span className="workspace-eyebrow">DESIGNED FOR</span>
          <strong>{moduleInfo.designedFor}</strong>
          <p>Access must be granted by role and purpose when authentication is available.</p>
        </article>
      </section>

      <section className="module-capabilities-section">
        <div className="section-heading-workspace">
          <div>
            <span className="workspace-eyebrow">WHAT THIS MODULE SUPPORTS</span>
            <h2>Built around careful practice.</h2>
          </div>
          <p>These are workflow capabilities, not connected records.</p>
        </div>
        <div className="capability-grid">
          {moduleInfo.capabilities.map((capability, capabilityIndex) => (
            <article className="capability-card" key={capability}>
              <span>{String(capabilityIndex + 1).padStart(2, '0')}</span>
              <strong>{capability}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="module-flow-section">
        <div className="section-heading-workspace">
          <div>
            <span className="workspace-eyebrow">A HUMAN-LED WORKFLOW</span>
            <h2>One step at a time.</h2>
          </div>
          <p>Every step should have a clear owner and a reason.</p>
        </div>
        <ol className="module-flow-list">
          {moduleInfo.steps.map((step, stepIndex) => (
            <li key={step}>
              <span>{String(stepIndex + 1).padStart(2, '0')}</span>
              <strong>{step}</strong>
            </li>
          ))}
        </ol>
      </section>

      <section className="safeguard-section">
        <div className="safeguard-mark" aria-hidden="true">
          *
        </div>
        <div>
          <span className="workspace-eyebrow">PROTECT PEOPLE</span>
          <h2>Care is part of the process.</h2>
          <ul>
            {moduleInfo.safeguards.map((safeguard) => (
              <li key={safeguard}>{safeguard}</li>
            ))}
          </ul>
        </div>
      </section>

      <div className="module-page-footer">
        <span>
          {moduleInfo.slug === 'reports'
            ? 'Only a synthetic sample and temporary browser-session previews appear here. Nothing is sent or persisted.'
            : 'This screen explains the workflow. It does not accept or store records.'}
        </span>
        <Link href={`/admin/${nextModule.slug}`}>
          Next: {nextModule.shortName} <b aria-hidden="true">-&gt;</b>
        </Link>
      </div>
    </>
  );
}
