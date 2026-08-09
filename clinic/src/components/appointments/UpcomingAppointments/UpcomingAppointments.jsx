"use client";

import Image from "next/image";

import {
  FiCalendar,
  FiClock,
} from "react-icons/fi";

import styles from "./UpcomingAppointments.module.scss";

export default function UpcomingAppointments({
  appointments,
}) {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Upcoming Appointments</h3>

        <button type="button">
          View All
        </button>
      </div>

      <div className={styles.list}>
        {appointments.map((item) => (
          <article
            key={item.id}
            className={styles.item}
          >
            <Image
              src={`https://randomuser.me/api/portraits/${
                item.id % 2 === 0
                  ? "men"
                  : "women"
              }/${40 + item.id}.jpg`}
              alt={item.patient}
              width={58}
              height={58}
            />

            <div className={styles.info}>
              <h4>{item.patient}</h4>

              <p>
                {item.treatment}
              </p>

              <span>
                {item.doctor}
              </span>
            </div>

            <div className={styles.date}>
              <div>
                <FiCalendar />

                <small>
                  {item.date}
                </small>
              </div>

              <div>
                <FiClock />

                <small>
                  {item.time}
                </small>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}