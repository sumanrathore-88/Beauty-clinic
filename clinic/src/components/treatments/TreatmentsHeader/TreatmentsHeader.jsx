"use client";

import { FiActivity } from "react-icons/fi";

import styles from "./TreatmentsHeader.module.scss";

export default function TreatmentsHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.title}>
        <div className={styles.icon}>
          <FiActivity />
        </div>

        <div>
          <h1>Treatments</h1>

          <p>
            Manage clinic treatments and
            procedures.
          </p>
        </div>
      </div>
    </header>
  );
}