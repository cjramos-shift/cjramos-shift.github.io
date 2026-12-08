import styles from './Breadcrumb.module.css';

// items: plain labels from the outermost level to the current view (the last one).
export default function Breadcrumb({ items, label }) {
  return (
    <nav aria-label={label}>
      <ol className={styles.trail}>
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;
          return (
            <li key={item} className={styles.item} aria-current={isCurrent ? 'location' : undefined}>
              {item}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
