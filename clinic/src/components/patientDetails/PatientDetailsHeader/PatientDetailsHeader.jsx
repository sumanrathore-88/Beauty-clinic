"use client";

import Link from "next/link";
import Image from "next/image";

import {
  FiArrowLeft,
  FiSearch,
  FiBell,
  FiChevronDown,
} from "react-icons/fi";

import styles from "./PatientDetailsHeader.module.scss";

export default function PatientDetailsHeader({
  patientId,
}) {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link
          href="/patients"
          className={styles.back}
        >
          <FiArrowLeft />
        </Link>

        <div>
          <h1>Patient Details</h1>

          <p>
            Patient ID : {patientId}
          </p>
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.icon}>
          <FiSearch />
        </button>

        <button className={styles.icon}>
          <FiBell />
          <span className={styles.badge}>
            3
          </span>
        </button>

        <div className={styles.profile}>
          <Image
            src="https://i.pravatar.cc/150?img=12"
            alt="Admin"
            width={46}
            height={46}
          />

          <div>
            <h4>Dr. Administrator</h4>
            <span>Clinic Manager</span>
          </div>

          <FiChevronDown />
        </div>
      </div>
    </header>
  );
}