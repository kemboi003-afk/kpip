import Link from 'next/link';

const taskPaths = [
  {
    number: '01',
    label: 'Get urgent help',
    detail: 'Call or view official emergency contacts',
    href: '/workspace/help',
    tone: 'urgent',
  },
  {
    number: '02',
    label: 'Report a concern',
    detail: 'Share a concern for analyst review',
    href: '/workspace/report',
    tone: 'report',
  },
  {
    number: '03',
    label: 'Learn & prepare',
    detail: 'Open trusted first-aid resources',
    href: '/workspace/learn',
    tone: 'learn',
  },
] as const;

export function DashboardPanel() {
  return (
    <section className="task-page" aria-labelledby="task-page-heading">
      <div className="task-page-heading">
        <span className="workspace-eyebrow">COMMUNITY SAFETY</span>
        <h1 id="task-page-heading">What do you need right now?</h1>
        <p>Choose the next step. You can return here at any time.</p>
      </div>

      <div className="task-choice-list" aria-label="Community service choices">
        {taskPaths.map((task) => (
          <Link
            className={`task-choice-link task-choice-${task.tone}`}
            href={task.href}
            key={task.href}
          >
            <span className="task-choice-number">{task.number}</span>
            <span className="task-choice-copy">
              <strong>{task.label}</strong>
              <small>{task.detail}</small>
            </span>
            <span className="task-choice-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        ))}
      </div>

      <div className="task-page-note">
        <strong>For immediate danger, call 112.</strong>
        <span>CivicWatch cannot receive emergency calls or send responders.</span>
      </div>
    </section>
  );
}
