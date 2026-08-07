"use client";

import styles from "./ScheduleGrid.module.scss";

const timeSlots = [
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "01:00",
  "02:00",
  "03:00",
  "04:00",
  "05:00",
];

const doctors = [
  {
    id: 1,
    name: "Dr. Emily",
  },
  {
    id: 2,
    name: "Dr. David",
  },
  {
    id: 3,
    name: "Dr. Olivia",
  },
  {
    id: 4,
    name: "Dr. James",
  },
];

const schedules = [
  {
    doctor: 1,
    time: "09:00",
    title: "Botox",
    color: "green",
  },
  {
    doctor: 2,
    time: "10:00",
    title: "Chemical Peel",
    color: "orange",
  },
  {
    doctor: 3,
    time: "12:00",
    title: "Laser",
    color: "purple",
  },
  {
    doctor: 4,
    time: "03:00",
    title: "Facelift",
    color: "blue",
  },
];

export default function ScheduleGrid() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h2>Today's Schedule</h2>

        <button>
          View All
        </button>
      </div>

      <div className={styles.grid}>
        <div className={styles.corner}></div>

        {doctors.map((doctor) => (
          <div
            key={doctor.id}
            className={styles.doctor}
          >
            {doctor.name}
          </div>
        ))}

        {timeSlots.map((time) => (
          <div
            key={time}
            className={styles.row}
          >
            <div className={styles.time}>
              {time}
            </div>

            {doctors.map((doctor) => {
              const appointment =
                schedules.find(
                  (item) =>
                    item.time ===
                      time &&
                    item.doctor ===
                      doctor.id
                );

              return (
                <div
                  key={
                    doctor.id +
                    time
                  }
                  className={
                    styles.cell
                  }
                >
                  {appointment && (
                    <div
                      className={`${styles.event} ${
                        styles[
                          appointment.color
                        ]
                      }`}
                    >
                      {
                        appointment.title
                      }
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}