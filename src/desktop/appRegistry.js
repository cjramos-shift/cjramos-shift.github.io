import AppContentPlaceholder from '../apps/placeholder/AppContentPlaceholder.jsx';

// AD12: the single list that feeds icons, Start menu, taskbar, portable grid and section links.
// Order = visual hierarchy (most important first). Titles come from i18n (uiText.appTitles).
export const desktopApps = [
  { id: 'about', iconName: 'idCard', preferredWidth: 620, Content: AppContentPlaceholder },
  { id: 'experience', iconName: 'briefcase', preferredWidth: 680, Content: AppContentPlaceholder },
  { id: 'skills', iconName: 'chip', preferredWidth: 620, Content: AppContentPlaceholder },
  { id: 'projects', iconName: 'folder', preferredWidth: 720, Content: AppContentPlaceholder },
  { id: 'resume', iconName: 'document', preferredWidth: 520, Content: AppContentPlaceholder },
  { id: 'contact', iconName: 'envelope', preferredWidth: 600, Content: AppContentPlaceholder },
];

export const DEFAULT_APP_ID = 'about';

export const desktopAppIds = desktopApps.map((app) => app.id);

export function findDesktopApp(appId) {
  return desktopApps.find((app) => app.id === appId);
}
