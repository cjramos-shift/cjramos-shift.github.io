import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../../i18n/useLocale.js';
import ProjectDetail from './ProjectDetail.jsx';
import ProjectList from './ProjectList.jsx';

// Folder list → project detail. launchOptions.projectId opens a project directly (e.g. from Experience).
// Focus follows the view only after the visitor's own navigation, never on first render.
export default function ProjectsApp({ launchOptions }) {
  const { content } = useLocale();
  const [selectedProjectId, setSelectedProjectId] = useState(launchOptions?.projectId ?? null);
  const containerRef = useRef(null);
  const pendingFocusSelector = useRef(null);
  const selectedProject = content.projects.find((project) => project.id === selectedProjectId);

  useEffect(() => {
    if (!pendingFocusSelector.current) return;
    containerRef.current?.querySelector(pendingFocusSelector.current)?.focus();
    pendingFocusSelector.current = null;
  }, [selectedProjectId]);

  function showProject(projectId) {
    pendingFocusSelector.current = '[data-detail-heading]';
    setSelectedProjectId(projectId);
  }

  function showList() {
    pendingFocusSelector.current = `[data-project-id="${selectedProjectId}"]`;
    setSelectedProjectId(null);
  }

  return (
    <div ref={containerRef}>
      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={showList} />
      ) : (
        <ProjectList projects={content.projects} onSelect={showProject} />
      )}
    </div>
  );
}
