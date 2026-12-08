import styles from './TagList.module.css';

// tags: [{ key, label, detail? }]. detail is shown smaller, e.g. years of experience.
export default function TagList({ tags, label }) {
  return (
    <ul className={styles.list} aria-label={label}>
      {tags.map((tag) => (
        <li key={tag.key} className={styles.tag}>
          {tag.label}
          {tag.detail && <span className={styles.detail}> · {tag.detail}</span>}
        </li>
      ))}
    </ul>
  );
}
