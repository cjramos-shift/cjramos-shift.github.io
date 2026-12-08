import LauncherList from './LauncherList.jsx';
import SkipToContentButton from './SkipToContentButton.jsx';
import Taskbar from './Taskbar.jsx';
import Wallpaper from './Wallpaper.jsx';
import styles from './DesktopLayout.module.css';
import WindowsLayer from './WindowsLayer.jsx';

export default function DesktopLayout() {
  return (
    <div className={styles.desktop}>
      <Wallpaper />
      <SkipToContentButton />
      <main className={styles.workspace}>
        <LauncherList layout="column" />
        <WindowsLayer />
      </main>
      <Taskbar />
    </div>
  );
}
