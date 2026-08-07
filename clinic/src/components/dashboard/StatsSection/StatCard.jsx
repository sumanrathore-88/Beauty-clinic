import styles from "./StatCard.module.scss";

export default function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <article
      className={`${styles.card} ${styles[item.theme]}`}
    >
      <div className={styles.overlay}></div>

      <div className={styles.icon}>
        <Icon />
      </div>

      <div className={styles.content}>
        <p>{item.title}</p>
        <h3>{item.value}</h3>
      </div>
    </article>
  );
}