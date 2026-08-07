"use client";

import AppointmentCard from "../AppointmentCard/AppointmentCard";

import styles from "./Calendar.module.scss";

const weekDays = [
  {
    day: "Monday",
    date: 18,
  },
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
];

const timeSlots = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
];

export default function Calendar({
  appointments,
}) {
  return (
    <section className={styles.calendar}>
      {/* Header */}

      <div className={styles.header}>
        <div className={styles.timeHeader}>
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
        {/* Time Column */}

        <div className={styles.timeColumn}>
          {timeSlots.map((time) => (
            <div
              key={time}
              className={styles.time}
            >
              {time}
            </div>
          ))}
        </div>

        {/* Days */}

        <div className={styles.days}>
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

              {/* Appointments */}

              {appointments
                .filter(
                  (item) =>
                    item.day ===
                    day.day
                )
                .map(
                  (appointment) => (
                    <AppointmentCard
                      key={
                        appointment.id
                      }
                      appointment={
                        appointment
                      }
                    />
                  )
                )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}