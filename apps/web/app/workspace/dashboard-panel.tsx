import Link from 'next/link';

export function DashboardPanel() {
  return (
    <>
      <section className="workspace-heading">
        <div>
          <span className="workspace-eyebrow">PEOPLE FIRST</span>
          <h1>
            A practical place
            <br />
            <em>to start.</em>
          </h1>
        </div>
        <p>Choose the service you need.</p>
      </section>

      <section className="workspace-urgent-help" aria-labelledby="workspace-urgent-heading">
        <div>
          <span className="workspace-eyebrow">NEED HELP RIGHT NOW?</span>
          <h2 id="workspace-urgent-heading">Contact emergency services directly.</h2>
          <p>CivicWatch cannot receive emergency calls or send responders.</p>
        </div>
        <div className="workspace-urgent-actions">
          <a href="tel:112">Call 112</a>
          <Link href="/workspace/help">See all official contacts</Link>
        </div>
      </section>

      <section className="workspace-services" aria-labelledby="workspace-services-heading">
        <div className="workspace-services-heading">
          <span className="workspace-eyebrow">COMMUNITY SERVICES</span>
          <h2 id="workspace-services-heading">What would you like to do?</h2>
        </div>
        <div className="start-here-grid">
          <Link className="start-here-card" href="/workspace/report">
            <span>REPORT</span>
            <strong>Report an incident</strong>
            <small>Open the local form preview. Nothing is submitted or saved.</small>
          </Link>
          <Link className="start-here-card" href="/workspace/learn">
            <span>LEARN</span>
            <strong>Learn</strong>
            <small>Find first-aid learning resources</small>
          </Link>
        </div>
      </section>
    </>
  );
}
