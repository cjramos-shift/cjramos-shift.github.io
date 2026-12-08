import { useLocale } from '../../i18n/useLocale.js';
import PixelIcon from '../../ui/PixelIcon.jsx';
import layout from '../shared/appLayout.module.css';
import ProjectMeta from './ProjectMeta.jsx';
import styles from './ProjectsApp.module.css';

const FOLDER_KINDS = ['professional', 'github'];

export default function ProjectList({ projects, onSelect }) {
  const { uiText } = useLocale();
  const texts = uiText.projects;

  return (
    <div className={layout.content}>
      <p className={layout.intro}>{texts.intro}</p>
      {FOLDER_KINDS.map((kind) => (
        <section key={kind} className={layout.section} aria-labelledby={`projects-${kind}`}>
          <h3 id={`projects-${kind}`} className={styles.folderHeading}>
            <PixelIcon name="folder" size={28} />
            {texts.folders[kind]}
          </h3>
          <ul className={styles.list}>
            {projects
              .filter((project) => project.kind === kind)
              .map((project) => (
                <li key={project.id}>
                  <button
                    type="button"
                    className={styles.item}
                    data-project-id={project.id}
                    onClick={() => onSelect(project.id)}
                  >
                    {/* The spaces keep the accessible name readable: "Name Tagline Meta" instead of "NameTaglineMeta". */}
                    <span className={styles.itemName}>{project.name}</span>{' '}
                    <span>{project.tagline}</span>{' '}
                    <ProjectMeta project={project} />
                  </button>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
