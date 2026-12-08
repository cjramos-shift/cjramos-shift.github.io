import { useOpenApp } from '../../desktop/hooks/useOpenApp.js';
import { useLocale } from '../../i18n/useLocale.js';
import Disclosure from '../../ui/Disclosure.jsx';
import PixelButton from '../../ui/PixelButton.jsx';
import RichText from '../../ui/RichText.jsx';
import { formatMonthPeriod } from '../shared/formatPeriod.js';
import layout from '../shared/appLayout.module.css';
import styles from './ExperienceApp.module.css';

export default function JobEntry({ job }) {
  const { uiText, content } = useLocale();
  const openApp = useOpenApp();
  const relatedProjects = content.projects.filter((project) => job.relatedProjectIds.includes(project.id));
  // The {' '} keep the accessible name readable ("Role Company Period"); flex layout ignores them.
  const summary = (
    <span className={styles.summary}>
      <span className={styles.role}>{job.role}</span>{' '}
      <span className={styles.company}>{job.company}</span>{' '}
      <span className={layout.meta}>{formatMonthPeriod(job.start, job.end, uiText.common.present)}</span>
    </span>
  );

  return (
    <Disclosure summary={summary} isInitiallyOpen={job.end === null}>
      <div className={layout.section}>
        <p className={layout.meta}>
          {job.location} · {job.sector}
        </p>
        <ul className={layout.bulletList}>
          {job.highlights.map((highlight, index) => (
            <li key={index}>
              <RichText segments={highlight} />
            </li>
          ))}
        </ul>
        {relatedProjects.map((project) => (
          <p key={project.id} className={styles.relatedProject}>
            <span>{uiText.experience.relatedProject}</span>
            <PixelButton iconName="folder" onClick={() => openApp('projects', { projectId: project.id })}>
              {project.name}
            </PixelButton>
          </p>
        ))}
      </div>
    </Disclosure>
  );
}
