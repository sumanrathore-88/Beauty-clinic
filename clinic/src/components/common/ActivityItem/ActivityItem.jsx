import styles from "./ActivityItem.module.scss";

export default function ActivityItem({ item }) {
  return (
    <article className={styles.item}>
      <span
        className={`${styles.dot} ${styles[item.type]}`}
      />

      <div className={styles.content}>
        <h4>{item.title}</h4>

        <small>{item.time}</small>
      </div>
    </article>
  );
}