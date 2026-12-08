import styles from './ExternalLink.module.css';

// RC06: new tab, no opener, and the new-tab behaviour is announced to screen readers (link colors: global.css).
export default function ExternalLink({ href, newTabHint, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className={styles.newTabMark} aria-hidden="true">
        ↗
      </span>
      <span className={styles.visuallyHidden}> {newTabHint}</span>
    </a>
  );
}
