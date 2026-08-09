"use client";

import styles from "./SummaryCard.module.scss";

export default function SummaryCard({
  item,
}) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.icon}>
          {item.icon}
        </div>

        <span className={styles.change}>
          {item.change}
        </span>
      </div>

      <h2>{item.value}</h2>

      <p>{item.title}</p>
    </article>
  );
}