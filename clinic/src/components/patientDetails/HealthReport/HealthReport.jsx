"use client";

import {
  FiFileText,
  FiDownload,
} from "react-icons/fi";

import reportsData from "./reportsData";

import styles from "./HealthReport.module.scss";

export default function HealthReport() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Health Reports</h3>

        <button>•••</button>
      </div>

      <div className={styles.list}>
        {reportsData.map((report) => (
          <div
            key={report.id}
            className={styles.report}
          >
            <div className={styles.left}>
              <div className={styles.icon}>
                <FiFileText />
              </div>

              <div className={styles.details}>
                <h4>{report.title}</h4>

                <span>
                  {report.type} • {report.size}
                </span>

                <small>{report.date}</small>
              </div>
            </div>

            <button
              className={styles.download}
            >
              <FiDownload />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}