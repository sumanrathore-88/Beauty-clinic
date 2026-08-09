"use client";

import Image from "next/image";

import { FiBell } from "react-icons/fi";

import styles from "./PaymentsHeader.module.scss";

export default function PaymentsHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1>Payments</h1>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.notification}
        >
          <FiBell />

          <span className={styles.badge}></span>
        </button>

        <div className={styles.profile}>
          <div className={styles.avatar}>
            <Image
              src="https://randomuser.me/api/portraits/women/68.jpg"
              alt="Admin"
              fill
              sizes="48px"
            />
          </div>

          <div className={styles.info}>
            <h4>Anahera Jones</h4>

            <span>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}