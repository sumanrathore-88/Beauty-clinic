"use client";

import { FiEye } from "react-icons/fi";

import appointmentData from "./appointmentData";

import styles from "./AppointmentHistory.module.scss";

export default function AppointmentHistory() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Appointment History</h3>

        <button>View All</button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Date & Time</th>
              <th>Doctor</th>
              <th>Treatment</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {appointmentData.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>

                <td>
                  <strong>{item.date}</strong>

                  <small>{item.time}</small>
                </td>

                <td>{item.doctor}</td>

                <td>{item.treatment}</td>

                <td>
                  <span
                    className={`${styles.badge} ${
                      styles[
                        item.status
                          .toLowerCase()
                          .replace(/\s/g, "")
                      ]
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                <td>
                  <button className={styles.view}>
                    <FiEye />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}