"use client";

import Image from "next/image";
import Link from "next/link";

import {
  FiStar,
  FiPhone,
  FiMail,
  FiAward,
} from "react-icons/fi";

import styles from "./AssignedDoctor.module.scss";

export default function AssignedDoctor() {
  const doctor = {
    id: "DB-001",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    name: "Dr. Olivia Grant",
    specialization: "Dermatologist",
    experience: "12 Years Experience",
    rating: 4.9,
    phone: "+1 (234) 567-890",
    email: "olivia.grant@clinic.com",
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Assigned Doctor</h3>
      </div>

      <div className={styles.avatar}>
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="120px"
        />
      </div>

      <h4>{doctor.name}</h4>

      <p className={styles.specialization}>
        {doctor.specialization}
      </p>

      <div className={styles.rating}>
        <FiStar />

        <span>{doctor.rating}</span>
      </div>

      <div className={styles.info}>
        <div>
          <FiAward />
          <span>{doctor.experience}</span>
        </div>

        <div>
          <FiPhone />
          <span>{doctor.phone}</span>
        </div>

        <div>
          <FiMail />
          <span>{doctor.email}</span>
        </div>
      </div>

      <div className={styles.buttons}>
        <a
          href={`tel:${doctor.phone}`}
          className={styles.call}
        >
          <FiPhone />
          Call
        </a>

        <a
          href={`mailto:${doctor.email}`}
          className={styles.mail}
        >
          <FiMail />
          Email
        </a>
      </div>

      <Link
        href={`/doctors/${doctor.id}`}
        className={styles.profile}
      >
        View Profile
      </Link>
    </section>
  );
}