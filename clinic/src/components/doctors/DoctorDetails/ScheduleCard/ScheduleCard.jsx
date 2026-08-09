"use client";

import {
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import styles from "./ScheduleCard.module.scss";

const schedule = [
  {
    id: 1,
    day: "Monday",
    date: "04 Aug",
    time: "09:00 AM - 05:00 PM",
    patients: 14,
    status: "Available",
  },
  {
    id: 2,
    day: "Tuesday",
    date: "05 Aug",
    time: "10:00 AM - 04:00 PM",
    patients: 11,
    status: "Available",
  },
  {
    id: 3,
    day: "Wednesday",
    date: "06 Aug",
    time: "09:30 AM - 03:30 PM",
    patients: 8,
    status: "Busy",
  },
  {
    id: 4,
    day: "Thursday",
    date: "07 Aug",
    time: "09:00 AM - 05:00 PM",
    patients: 16,
    status: "Available",
  },
  {
    id: 5,
    day: "Friday",
    date: "08 Aug",
    time: "11:00 AM - 03:00 PM",
    patients: 6,
    status: "Offline",
  },
];

export default function ScheduleCard() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Weekly Schedule</h3>

        <button>
          View Full Schedule
        </button>
      </div>

      <div className={styles.list}>
        {schedule.map((item) => (
          <div
            key={item.id}
            className={styles.row}
          >
            <div className={styles.left}>
              <div className={styles.icon}>
                <FiCalendar />
              </div>

              <div>
                <h4>
                  {item.day}
                </h4>

                <span>{item.date}</span>
              </div>
            </div>

            <div className={styles.center}>
              <FiClock />

              <span>{item.time}</span>
            </div>

            <div className={styles.right}>
              <small>
                {item.patients} Patients
              </small>

              <span
                className={`${styles.badge} ${
                  styles[item.status.toLowerCase()]
                }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}