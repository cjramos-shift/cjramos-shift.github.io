import { useLocale } from '../../i18n/useLocale.js';
import { formatYearPeriod } from '../shared/formatPeriod.js';
import layout from '../shared/appLayout.module.css';
import styles from './ProjectsApp.module.css';

// Professional projects show the company; GitHub projects show their period and status.
export default function ProjectMeta({ project }) {
  const { uiText } = useLocale();
  const texts = uiText.projects;
  const origin = project.organization ?? formatYearPeriod(project.startYear, project.endYear, uiText.common.present);
  const parts = [origin, project.lastUpdatedYear && texts.lastUpdated(project.lastUpdatedYear)].filter(Boolean);

  return (
    <span className={styles.meta}>
      <span className={layout.meta}>{parts.join(' · ')}</span>
      {project.isInProgress && (
        <>
          {' '}
          <span className={styles.badge}>{texts.inProgress}</span>
        </>
      )}
    </span>
  );
}
