"use client";

import {
  FiClock,
  FiCheckSquare,
} from "react-icons/fi";

import styles from "./SurgeryCard.module.scss";

export default function SurgeryCard({
  surgery,
}) {
  const top =
    ((surgery.startHour - 9) * 100) +
    (surgery.startMinute / 60) * 100 +
    8;

  const height =
    (surgery.duration / 60) * 100 - 16;

  return (
    <article
      className={`${styles.card} ${
        styles[surgery.color]
      }`}
      style={{
        top: `${top}px`,
        height: `${height}px`,
      }}
    >
      <div className={styles.top}>
        <span className={styles.room}>
          {surgery.room}
        </span>

        <span className={styles.time}>
          <FiClock />

          {`${String(
            surgery.startHour
          ).padStart(2, "0")}:${String(
            surgery.startMinute
          ).padStart(2, "0")}`}
        </span>
      </div>

      <h4>{surgery.doctor}</h4>

      <p>{surgery.treatment}</p>

      <div className={styles.bottom}>
        <span>
          {surgery.category}
        </span>

        <FiCheckSquare />
      </div>
    </article>
  );
}