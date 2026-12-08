import { joinClassNames } from './joinClassNames.js';
import PixelIcon from './PixelIcon.jsx';
import styles from './PixelButton.module.css';

// One visual button for actions (onClick) and for links (href), so both look and feel the same.
// variant: "primary" | "secondary".
export default function PixelButton({ variant = 'secondary', iconName, href, children, ...otherProps }) {
  const className = joinClassNames(styles.button, styles[variant]);
  const content = (
    <>
      {iconName && <PixelIcon name={iconName} size={20} />}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a className={className} href={href} {...otherProps}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={className} {...otherProps}>
      {content}
    </button>
  );
}
