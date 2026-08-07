"use client";

import {
  FiActivity,
  FiUser,
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import styles from "./TreatmentCard.module.scss";

export default function TreatmentCard() {
  const treatment = {
    name: "Laser Skin Rejuvenation",
    doctor: "Dr. Olivia Grant",
    startDate: "12 Aug 2026",
    endDate: "12 Sep 2026",
    status: "In Progress",
    progress: 72,
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Current Treatment</h3>

        <span className={styles.status}>
          {treatment.status}
        </span>
      </div>

      <div className={styles.grid}>
        <div className={styles.item}>
          <div className={styles.icon}>
            <FiActivity />
          </div>

          <div>
            <label>Treatment</label>
            <span>{treatment.name}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiUser />
          </div>

          <div>
            <label>Doctor</label>
            <span>{treatment.doctor}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiCalendar />
          </div>

          <div>
            <label>Start Date</label>
            <span>{treatment.startDate}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiClock />
          </div>

          <div>
            <label>Expected Completion</label>
            <span>{treatment.endDate}</span>
          </div>
        </div>
      </div>

      <div className={styles.progressSection}>
        <div className={styles.progressTop}>
          <span>Treatment Progress</span>
          <strong>{treatment.progress}%</strong>
        </div>

        <div className={styles.progressBar}>
          <div
            className={styles.progress}
            style={{
              width: `${treatment.progress}%`,
            }}
          />
        </div>
      </div>
    </section>
  );
}