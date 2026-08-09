import styles from "./StatusBadge.module.scss";

export default function StatusBadge({ status }) {
  const className = status
    .toLowerCase()
    .replace(/\s+/g, "");

  return (
    <span className={`${styles.badge} ${styles[className]}`}>
      {status}
    </span>
  );
}