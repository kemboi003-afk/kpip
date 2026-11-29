import Image from 'next/image';
import Link from 'next/link';
import { workspaceModules } from './modules';

export function DashboardPanel() {
  return (
    <>
      <section className="workspace-heading">
        <div>
          <span className="workspace-eyebrow">A SHARED VIEW</span>
          <h1>
            One view.
            <br />
            <em>Shared purpose.</em>
          </h1>
        </div>
        <p>
          Move from community listening to careful understanding and peaceful action—with people and
          context at the centre.
        </p>
        <figure className="workspace-heading-photo">
          <Image
            src="/images/children-community-play.jpg"
            alt="Children jump rope and play together outdoors"
            fill
            sizes="(max-width: 680px) 100vw, 240px"
          />
          <figcaption>Peace grows where children can play.</figcaption>
        </figure>
      </section>

      <div className="workspace-preview-note">
        <span className="note-sprout">✳</span>
        <div>
          <strong>Designed for responsible peace intelligence.</strong>
          <p>
            This preview contains no live incident, source, partner or community records. The
            sections below show the intended workflows without presenting sample information as
            fact.
          </p>
        </div>
      </div>

      <section className="workspace-summary-grid" aria-label="Platform summary">
        <article className="summary-card summary-card-featured">
          <span>THE APPROACH</span>
          <strong>
            Listen.
            <br />
            Understand.
            <br />
            <em>Act with care.</em>
          </strong>
          <p>Evidence, context and human review at every step.</p>
        </article>
        <article className="summary-card">
          <span>SHARED WORKFLOW</span>
          <div className="summary-icon">01</div>
          <h2>Community voice</h2>
          <p>Information starts with people and is handled with care.</p>
          <Link href="/workspace/reports">
            Explore safe intake <b>↗</b>
          </Link>
        </article>
        <article className="summary-card">
          <span>QUALITY & TRUST</span>
          <div className="summary-icon">02</div>
          <h2>Evidence first</h2>
          <p>Every assessment shows what supports it and what is still unknown.</p>
          <Link href="/workspace/verification">
            Explore verification <b>↗</b>
          </Link>
        </article>
        <article className="summary-card">
          <span>PEACEFUL ACTION</span>
          <div className="summary-icon">03</div>
          <h2>Human-led response</h2>
          <p>Reviewed insight can support thoughtful local peacebuilding.</p>
          <Link href="/workspace/responses">
            Explore response <b>↗</b>
          </Link>
        </article>
      </section>

      <section className="workflow-overview">
        <div className="section-heading-workspace">
          <div>
            <span className="workspace-eyebrow">ONE CONNECTED PLATFORM</span>
            <h2>From signal to understanding.</h2>
          </div>
          <p>Each step keeps source, review and context connected.</p>
        </div>
        <div className="workflow-track">
          {['Listen safely', 'Screen & verify', 'Understand patterns', 'Review & respond'].map(
            (step, index) => (
              <div className="workflow-step" key={step}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
                {index < 3 && <i aria-hidden="true">→</i>}
              </div>
            ),
          )}
        </div>
      </section>

      <section className="module-index">
        <div className="section-heading-workspace">
          <div>
            <span className="workspace-eyebrow">EXPLORE THE WORK</span>
            <h2>All platform modules</h2>
          </div>
          <p>Open a section to see its purpose, workflow and safeguards.</p>
        </div>
        <div className="module-index-grid">
          {workspaceModules.map((module, index) => (
            <Link
              className="module-index-card"
              href={`/workspace/${module.slug}`}
              key={module.slug}
            >
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <strong>{module.title}</strong>
                <small>{module.description}</small>
              </div>
              <b aria-hidden="true">↗</b>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
