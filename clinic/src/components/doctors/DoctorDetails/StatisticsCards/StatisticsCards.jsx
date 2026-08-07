"use client";

import {
  FiCalendar,
  FiUsers,
  FiStar,
  FiDollarSign,
} from "react-icons/fi";

import styles from "./StatisticsCards.module.scss";

const stats = [
  {
    id: 1,
    title: "Appointments",
    value: "1,248",
    icon: <FiCalendar />,
    theme: "green",
  },
  {
    id: 2,
    title: "Patients",
    value: "856",
    icon: <FiUsers />,
    theme: "blue",
  },
  {
    id: 3,
    title: "Average Rating",
    value: "4.9",
    icon: <FiStar />,
    theme: "yellow",
  },
  {
    id: 4,
    title: "Revenue",
    value: "$124K",
    icon: <FiDollarSign />,
    theme: "pink",
  },
];

export default function StatisticsCards() {
  return (
    <section className={styles.grid}>
      {stats.map((item) => (
        <div
          key={item.id}
          className={`${styles.card} ${styles[item.theme]}`}
        >
          <div className={styles.icon}>
            {item.icon}
          </div>

          <div className={styles.content}>
            <h3>{item.value}</h3>
            <span>{item.title}</span>
          </div>
        </div>
      ))}
    </section>
  );
}