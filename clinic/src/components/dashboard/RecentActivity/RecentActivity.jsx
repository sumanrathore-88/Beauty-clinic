import activityData from "./activityData";

import styles from "./RecentActivity.module.scss";

export default function RecentActivity() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Recent Activity</h3>
      </div>

      <div className={styles.timeline}>
        {activityData.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <div className={styles.left}>
              <div
                className={`${styles.dot} ${styles[item.color]}`}
              />

              <div className={styles.line} />
            </div>

            <div className={styles.content}>
              <small>{item.time}</small>

              <h4>{item.title}</h4>

              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}