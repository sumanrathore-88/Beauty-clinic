"use client";

import Image from "next/image";

import styles from "./AuthBanner.module.scss";

export default function AuthBanner({
  title,
  subtitle,
}) {
  return (
    <div className={styles.banner}>
      <div className={styles.overlay} />

      <div className={styles.content}>
        <Image
          src="/icon.svg"
          alt="Byutie"
          width={170}
          height={48}
          priority
        />

        <div className={styles.text}>
          <h1>{title}</h1>

          <p>{subtitle}</p>
        </div>

        <div className={styles.card}>
          <h3>Beauty Clinic Dashboard</h3>

          <p>
            Manage patients, doctors,
            appointments, billing,
            inventory and reports from a
            single modern dashboard.
          </p>
        </div>
      </div>
    </div>
  );
}