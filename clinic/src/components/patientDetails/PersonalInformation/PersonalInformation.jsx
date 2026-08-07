"use client";

import {
  FiCalendar,
  FiMapPin,
  FiPhone,
  FiBriefcase,
  FiFlag,
  FiHeart,
} from "react-icons/fi";

import styles from "./PersonalInformation.module.scss";

export default function PersonalInformation() {
  const patient = {
    dob: "15 March 1996",
    address:
      "221B Baker Street, New York, NY 10001",
    emergency: "+1 (987) 654-321",
    maritalStatus: "Single",
    occupation: "Software Engineer",
    nationality: "American",
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Personal Information</h3>
      </div>

      <div className={styles.list}>
        <div className={styles.item}>
          <div className={styles.icon}>
            <FiCalendar />
          </div>

          <div className={styles.content}>
            <label>Date of Birth</label>
            <span>{patient.dob}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiMapPin />
          </div>

          <div className={styles.content}>
            <label>Address</label>
            <span>{patient.address}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiPhone />
          </div>

          <div className={styles.content}>
            <label>Emergency Contact</label>
            <span>{patient.emergency}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiHeart />
          </div>

          <div className={styles.content}>
            <label>Marital Status</label>
            <span>{patient.maritalStatus}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiBriefcase />
          </div>

          <div className={styles.content}>
            <label>Occupation</label>
            <span>{patient.occupation}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiFlag />
          </div>

          <div className={styles.content}>
            <label>Nationality</label>
            <span>{patient.nationality}</span>
          </div>
        </div>
      </div>
    </section>
  );
}