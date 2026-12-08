import styles from './Disclosure.module.css';

// Progressive disclosure with the native <details> element: keyboard and screen-reader support built in.
export default function Disclosure({ summary, isInitiallyOpen = false, children }) {
  return (
    <details className={styles.disclosure} open={isInitiallyOpen}>
      <summary className={styles.summary}>{summary}</summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
