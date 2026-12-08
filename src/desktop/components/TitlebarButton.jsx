import PixelIcon from '../../ui/PixelIcon.jsx';
import styles from './TitlebarButton.module.css';

// 44px touch target around a smaller retro-looking face.
export default function TitlebarButton({ iconName, label, onClick }) {
  return (
    <button type="button" className={styles.button} aria-label={label} title={label} onClick={onClick}>
      <span className={styles.face}>
        <PixelIcon name={iconName} size={12} />
      </span>
    </button>
  );
}
