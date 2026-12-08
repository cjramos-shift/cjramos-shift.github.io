import { useLocale } from '../../i18n/useLocale.js';
import layout from '../shared/appLayout.module.css';
import JobEntry from './JobEntry.jsx';
import styles from './ExperienceApp.module.css';

// RC02: most recent first; only the current job starts expanded (progressive disclosure).
export default function ExperienceApp() {
  const { uiText, content } = useLocale();

  return (
    <div className={layout.content}>
      <p className={layout.intro}>{uiText.experience.intro}</p>
      <ol className={styles.timeline}>
        {content.experience.map((job) => (
          <li key={job.id}>
            <JobEntry job={job} />
          </li>
        ))}
      </ol>
    </div>
  );
}
