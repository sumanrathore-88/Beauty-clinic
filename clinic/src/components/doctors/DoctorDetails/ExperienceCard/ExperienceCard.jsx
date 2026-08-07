"use client";

import {
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiUsers,
} from "react-icons/fi";

import styles from "./ExperienceCard.module.scss";

export default function ExperienceCard() {
  const doctor = {
    experience: "10+ Years",
    education: "MBBS, MD (Dermatology)",
    license: "Medical License #MD-458721",
    membership: "American Academy of Dermatology",
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Professional Information</h3>
      </div>

      <div className={styles.list}>
        <div className={styles.item}>
          <div className={styles.icon}>
            <FiAward />
          </div>

          <div>
            <label>Experience</label>
            <span>{doctor.experience}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiBookOpen />
          </div>

          <div>
            <label>Education</label>
            <span>{doctor.education}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiCheckCircle />
          </div>

          <div>
            <label>Medical License</label>
            <span>{doctor.license}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiUsers />
          </div>

          <div>
            <label>Membership</label>
            <span>{doctor.membership}</span>
          </div>
        </div>
      </div>
    </section>
  );
}