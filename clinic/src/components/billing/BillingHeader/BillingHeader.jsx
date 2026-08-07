"use client";

import { FiCreditCard } from "react-icons/fi";

import styles from "./BillingHeader.module.scss";

export default function BillingHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div className={styles.icon}>
          <FiCreditCard />
        </div>

        <div>
          <h1>Billing & Payments</h1>

          <p>
            Manage invoices, payments and billing history.
          </p>
        </div>
      </div>
    </header>
  );
}