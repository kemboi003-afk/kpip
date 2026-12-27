import Link from 'next/link';
import type { PublicLocale } from '../public-locale';
import { getPublicCopy } from '../public-copy';

export function DashboardPanel({ locale }: { locale: PublicLocale }) {
  const t = getPublicCopy(locale).dashboard;
  const taskPaths = [
    {
      number: '01',
      label: t.choices[0][0],
      detail: t.choices[0][1],
      href: '/workspace/help',
      tone: 'urgent',
    },
    {
      number: '02',
      label: t.choices[1][0],
      detail: t.choices[1][1],
      href: '/workspace/report',
      tone: 'report',
    },
    {
      number: '03',
      label: t.choices[2][0],
      detail: t.choices[2][1],
      href: '/workspace/learn',
      tone: 'learn',
    },
  ] as const;

  return (
    <section className="task-page" aria-labelledby="task-page-heading">
      <div className="task-page-heading">
        <span className="workspace-eyebrow">{t.eyebrow}</span>
        <h1 id="task-page-heading">{t.heading}</h1>
        <p>{t.intro}</p>
      </div>

      <div className="task-choice-list" aria-label={getPublicCopy(locale).serviceChoices}>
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
        <strong>{t.emergency}</strong>
        <span>{t.emergencyNote}</span>
      </div>
    </section>
  );
}
