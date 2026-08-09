"use client";

import {
  FiDroplet,
  FiActivity,
  FiAlertTriangle,
  FiShield,
  FiPackage,
  FiHeart,
} from "react-icons/fi";

import styles from "./MedicalInformation.module.scss";

export default function MedicalInformation() {
  const medical = {
    bloodGroup: "O+",
    height: "172 cm",
    weight: "68 kg",
    allergies: "Penicillin, Peanuts",
    conditions: "Hypertension",
    medications: "Amlodipine 5mg",
  };

  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Medical Information</h3>
      </div>

      <div className={styles.list}>
        <div className={styles.item}>
          <div className={styles.icon}>
            <FiDroplet />
          </div>

          <div className={styles.content}>
            <label>Blood Group</label>
            <span>{medical.bloodGroup}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiActivity />
          </div>

          <div className={styles.content}>
            <label>Height</label>
            <span>{medical.height}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiHeart />
          </div>

          <div className={styles.content}>
            <label>Weight</label>
            <span>{medical.weight}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiAlertTriangle />
          </div>

          <div className={styles.content}>
            <label>Allergies</label>
            <span>{medical.allergies}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiShield />
          </div>

          <div className={styles.content}>
            <label>Medical Condition</label>
            <span>{medical.conditions}</span>
          </div>
        </div>

        <div className={styles.item}>
          <div className={styles.icon}>
            <FiPackage />
          </div>

          <div className={styles.content}>
            <label>Current Medication</label>
            <span>{medical.medications}</span>
          </div>
        </div>
      </div>
    </section>
  );
}