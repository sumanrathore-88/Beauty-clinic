"use client";

import Image from "next/image";

import { FiBell } from "react-icons/fi";

import styles from "./ReviewsHeader.module.scss";

export default function ReviewsHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <h1>Reviews</h1>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.notification}
        >
          <FiBell />

          <span className={styles.dot}></span>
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