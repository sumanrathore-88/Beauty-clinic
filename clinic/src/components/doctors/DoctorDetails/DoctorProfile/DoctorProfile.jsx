"use client";

import Image from "next/image";

import {
  FiStar,
  FiPhone,
  FiMail,
  FiEdit2,
  FiBriefcase,
} from "react-icons/fi";

import styles from "./DoctorProfile.module.scss";

export default function DoctorProfile() {
  const doctor = {
    name: "Dr. Olivia Grant",
    specialization: "Dermatologist",
    status: "Available",
    rating: 4.9,
    reviews: 2150,
    experience: "10 Years",
    phone: "(123) 456-7891",
    email: "olivia.grant@byutie.com",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  };

  return (
    <aside className={styles.card}>
      <div className={styles.status}>
        {doctor.status}
      </div>

      <div className={styles.image}>
        <Image
          src={doctor.image}
          alt={doctor.name}
          fill
          sizes="180px"
        />
      </div>

      <h2>{doctor.name}</h2>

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

      <button className={styles.button}>
        <FiEdit2 />
        Edit Profile
      </button>
    </aside>
  );
}