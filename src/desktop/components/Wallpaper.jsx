import { joinClassNames } from '../../ui/joinClassNames.js';
import styles from './Wallpaper.module.css';

// ND-10: static, original vaporwave scene drawn with CSS and SVG. Purely decorative.
export default function Wallpaper() {
  return (
    <div className={styles.wallpaper} aria-hidden="true">
      <div className={styles.sky} />
      <div className={styles.sun} />
      <div className={styles.floor} />
      <PalmSilhouette className={styles.palmLeft} />
      <PalmSilhouette className={joinClassNames(styles.palmRight, styles.mirrored)} />
      <div className={styles.scanlines} />
    </div>
  );
}

function PalmSilhouette({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 320" focusable="false">
      <path d="M96 320 C 104 250, 92 180, 112 96" fill="none" strokeWidth="12" strokeLinecap="round" />
      <path d="M112 96 Q 70 60 18 92 Q 66 78 112 104 Z" />
      <path d="M112 96 Q 84 40 40 30 Q 84 62 108 104 Z" />
      <path d="M112 96 Q 128 36 170 24 Q 132 64 116 104 Z" />
      <path d="M112 96 Q 160 70 196 104 Q 152 90 116 106 Z" />
      <path d="M112 96 Q 150 118 166 168 Q 134 124 112 106 Z" />
      <path d="M112 96 Q 70 112 52 160 Q 84 120 112 106 Z" />
    </svg>
  );
}
