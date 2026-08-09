"use client";

import Image from "next/image";
import { FiEye } from "react-icons/fi";

import patientData from "./patientData";

import styles from "./PatientTable.module.scss";

export default function PatientTable() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Assigned Patients</h3>

        <button>View All</button>
      </div>

      <div className={styles.table}>
        <div className={styles.head}>
          <span>Patient</span>
          <span>Treatment</span>
          <span>Date</span>
          <span>Status</span>
          <span>Action</span>
        </div>

        {patientData.map((patient) => (
          <div
            key={patient.id}
            className={styles.row}
          >
            <div className={styles.patient}>
              <Image
                src={patient.image}
                alt={patient.name}
                width={46}
                height={46}
              />

              <div>
                <h4>{patient.name}</h4>
                <small>{patient.id}</small>
              </div>
            </div>

            <span>{patient.treatment}</span>

            <span>
              {patient.date}
              <small>{patient.time}</small>
            </span>

            <span
              className={`${styles.badge} ${
                styles[
                  patient.status.toLowerCase()
                ]
              }`}
            >
              {patient.status}
            </span>

            <button className={styles.view}>
              <FiEye />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}