"use client";

import Link from "next/link";
import Image from "next/image";

import {
  FiArrowLeft,
  FiSearch,
  FiBell,
} from "react-icons/fi";

import styles from "./DoctorDetailsHeader.module.scss";

export default function DoctorDetailsHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link
          href="/doctors"
          className={styles.back}
        >
          <FiArrowLeft />
          <span>Back to Doctors</span>
        </Link>

        <h1>Doctor Details</h1>
      </div>

      <div className={styles.right}>
        <button className={styles.icon}>
          <FiSearch />
        </button>

        <button className={styles.icon}>
          <FiBell />
        </button>

        <div className={styles.profile}>
          <Image
            src="https://randomuser.me/api/portraits/women/65.jpg"
            alt="Admin"
            width={46}
            height={46}
          />

          <div>
            <h4>Anahera Jones</h4>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}