"use client";

import Image from "next/image";
import Link from "next/link";

import {
  FiPhone,
  FiMail,
  FiStar,
  FiEdit2,
  FiTrash2,
  FiBriefcase,
} from "react-icons/fi";

import styles from "./DoctorCard.module.scss";

export default function DoctorCard({
  doctor,
  onEdit,
  onDelete,
}) {
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span
          className={`${styles.status} ${
            styles[doctor.status.toLowerCase()]
          }`}
        >
          {doctor.status}
        </span>

        <div className={styles.actions}>
          <button onClick={() => onEdit(doctor)}>
            <FiEdit2 />
          </button>

          <button onClick={() => onDelete(doctor)}>
            <FiTrash2 />
          </button>
        </div>
      </div>

      <div className={styles.image}>
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="160px"
        />
      </div>

      <h3>{doctor.name}</h3>

      <p className={styles.specialization}>
        {doctor.specialization}
      </p>

      <div className={styles.rating}>
        <FiStar />

        <span>{doctor.rating}</span>

        <small>
          ({doctor.reviews} Reviews)
        </small>
      </div>

      <div className={styles.info}>
        <div>
          <FiBriefcase />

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

      <Link
        href={`/doctors/${doctor.id}`}
        className={styles.button}
      >
        View Profile
      </Link>
    </article>
  );
}