"use client";

import Image from "next/image";

import styles from "./UpcomingAppointments.module.scss";

const appointments = [
  {
    id: 1,
    patient: "Emma Watson",
    image: "https://randomuser.me/api/portraits/women/32.jpg",
    treatment: "Skin Consultation",
    time: "09:30 AM",
  },
  {
    id: 2,
    patient: "James Brown",
    image: "https://randomuser.me/api/portraits/men/41.jpg",
    treatment: "Laser Therapy",
    time: "11:00 AM",
  },
  {
    id: 3,
    patient: "Sophia Miller",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    treatment: "Botox",
    time: "02:00 PM",
  },
];

export default function UpcomingAppointments() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Upcoming Appointments</h3>
      </div>

      <div className={styles.list}>
        {appointments.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <Image
              src={item.image}
              alt={item.patient}
              width={46}
              height={46}
            />

            <div className={styles.info}>
              <h4>{item.patient}</h4>

              <span>{item.treatment}</span>
            </div>

            <small>{item.time}</small>
          </div>
        ))}
      </div>
    </section>
  );
}