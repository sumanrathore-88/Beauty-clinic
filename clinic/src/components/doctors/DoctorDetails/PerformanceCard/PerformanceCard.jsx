"use client";

import {
  FiTrendingUp,
  FiUsers,
  FiCalendar,
} from "react-icons/fi";

import styles from "./PerformanceCard.module.scss";

export default function PerformanceCard() {
  return (
    <section className={styles.card}>
      <h3>Monthly Performance</h3>

      <div className={styles.stats}>
        <div>
          <FiTrendingUp />
          <span>+18%</span>
          <small>Revenue</small>
        </div>

        <div>
          <FiUsers />
          <span>94%</span>
          <small>Patient Satisfaction</small>
        </div>

        <div>
          <FiCalendar />
          <span>124</span>
          <small>Appointments</small>
        </div>
      </div>
    </section>
  );
}