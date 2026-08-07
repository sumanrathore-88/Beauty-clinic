"use client";

import SurgeryCard from "../SurgeryCard/SurgeryCard";

import styles from "./SurgeryCalendar.module.scss";

const weekDays = [
  {
    day: "Tuesday",
    date: 19,
  },
  {
    day: "Wednesday",
    date: 20,
  },
  {
    day: "Thursday",
    date: 21,
  },
  {
    day: "Friday",
    date: 22,
  },
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
];

export default function SurgeryCalendar({
  surgeries,
}) {
  return (
    <section className={styles.calendar}>
      {/* Header */}

      <div className={styles.header}>
        <div className={styles.utc}>
          UTC +1
        </div>

        {weekDays.map((item) => (
          <div
            key={item.day}
            className={styles.day}
          >
            <span>{item.day}</span>

            <strong>
              {item.date}
            </strong>
          </div>
        ))}
      </div>

      {/* Body */}

      <div className={styles.body}>
        {/* Time */}

        <div className={styles.timeline}>
          {timeSlots.map((time) => (
            <div
              key={time}
              className={styles.time}
            >
              {time}
            </div>
          ))}
        </div>

        {/* Calendar */}

        <div className={styles.columns}>
          {weekDays.map((day) => (
            <div
              key={day.day}
              className={styles.column}
            >
              {/* Grid */}

              {timeSlots.map(
                (_, index) => (
                  <div
                    key={index}
                    className={
                      styles.slot
                    }
                  />
                )
              )}

              {/* Cards */}

              {surgeries
                .filter(
                  (item) =>
                    item.day ===
                    day.day
                )
                .map((item) => (
                  <SurgeryCard
                    key={item.id}
                    surgery={item}
                  />
                ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}