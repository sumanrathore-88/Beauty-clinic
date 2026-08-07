"use client";

import Image from "next/image";

import {
  FiClock,
  FiMapPin,
  FiUser,
  FiFileText,
} from "react-icons/fi";

import styles from "./OngoingAppointment.module.scss";

export default function OngoingAppointment({
  appointment,
}) {
  return (
    <section className={styles.card}>
      <h3>On Going Appointment</h3>

      <div className={styles.patient}>
        <Image
          src="https://randomuser.me/api/portraits/men/42.jpg"
          alt={appointment.patient}
          width={72}
          height={72}
        />

        <div>
          <h4>{appointment.patient}</h4>

          <p>{appointment.doctor}</p>
        </div>
      </div>

      <div className={styles.info}>
        <div>
          <span>ID</span>
          <strong>{appointment.id}</strong>
        </div>

        <div>
          <span>Treatment</span>
          <strong>{appointment.treatment}</strong>
        </div>
      </div>

      <div className={styles.time}>
        <FiClock />

        <div>
          <span>Est. Time</span>

          <strong>
            {appointment.estimatedTime}
          </strong>
        </div>
      </div>

      <div className={styles.notes}>
        <div className={styles.title}>
          <FiFileText />

          <h5>Consultation Notes</h5>
        </div>

        <p>{appointment.notes}</p>
      </div>

      <div className={styles.address}>
        <FiMapPin />

        <div>
          <span>Address</span>

          <p>{appointment.address}</p>
        </div>
      </div>

      <div className={styles.footer}>
        <FiUser />

        <span>
          {appointment.gender},
          {" "}
          {appointment.age} years old
        </span>
      </div>
    </section>
  );
}