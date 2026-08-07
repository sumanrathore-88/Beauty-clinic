"use client";

import {
  FiClock,
  FiUser,
} from "react-icons/fi";

import styles from "./AppointmentCard.module.scss";

export default function AppointmentCard({
  appointment,
}) {
  const top =
    ((appointment.startHour - 9) * 100) +
    (appointment.startMinute / 60) * 100 +
    8;

  const height =
    (appointment.duration / 60) * 100 - 16;

  return (
    <article
      className={`${styles.card} ${
        styles[appointment.color]
      }`}
      style={{
        top: `${top}px`,
        height: `${height}px`,
      }}
    >
      <div className={styles.header}>
        <span className={styles.time}>
          <FiClock />

          {`${String(
            appointment.startHour
          ).padStart(2, "0")}:${String(
            appointment.startMinute
          ).padStart(2, "0")}`}
        </span>

        <span className={styles.id}>
          {appointment.id}
        </span>
      </div>

      <h4>{appointment.patient}</h4>

      <p>{appointment.treatment}</p>

      <div className={styles.footer}>
        <FiUser />

        <span>{appointment.doctor}</span>
      </div>
    </article>
  );
}