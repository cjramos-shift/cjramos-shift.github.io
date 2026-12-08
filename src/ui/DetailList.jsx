import styles from './DetailList.module.css';

// details: [{ key, label, value }]; value may be text or an element such as a link.
export default function DetailList({ details }) {
  return (
    <dl className={styles.list}>
      {details.map((detail) => (
        <div key={detail.key} className={styles.row}>
          <dt className={styles.label}>{detail.label}</dt>
          <dd className={styles.value}>{detail.value}</dd>
        </div>
      ))}
    </dl>
  );
}
