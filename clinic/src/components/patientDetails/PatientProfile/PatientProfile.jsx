"use client";

import Image from "next/image";

import {
  FiEdit2,
  FiPhone,
  FiMail,
  FiDroplet,
  FiUser,
  FiCalendar,
} from "react-icons/fi";

import styles from "./PatientProfile.module.scss";

export default function PatientProfile() {
  const patient = {
    image: "https://i.pravatar.cc/300?img=32",
    name: "Emma Watson",
    age: 28,
    gender: "Female",
    blood: "O+",
    phone: "+1 (234) 567-890",
    email: "emma.watson@example.com",
    status: "Active",
  };

  return (
    <section className={styles.card}>
      <span className={styles.status}>
        {patient.status}
      </span>

      <div className={styles.avatar}>
        <Image
          src={patient.image}
          alt={patient.name}
          fill
          sizes="160px"
        />
      </div>

      <h2>{patient.name}</h2>

      <div className={styles.info}>
        <div>
          <FiCalendar />
          <span>{patient.age} Years</span>
        </div>

        <div>
          <FiUser />
          <span>{patient.gender}</span>
        </div>

        <div>
          <FiDroplet />
          <span>{patient.blood}</span>
        </div>

        <div>
          <FiPhone />
          <span>{patient.phone}</span>
        </div>

        <div>
          <FiMail />
          <span>{patient.email}</span>
        </div>
      </div>

      <button className={styles.button}>
        <FiEdit2 />
        Edit Profile
      </button>
    </section>
  );
}