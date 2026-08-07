"use client";

import {
  FiCreditCard,
  FiDownload,
} from "react-icons/fi";

import billingData from "./billingData";

import styles from "./BillingHistory.module.scss";

export default function BillingHistory() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Billing History</h3>

        <button>•••</button>
      </div>

      <div className={styles.list}>
        {billingData.map((bill) => (
          <div
            key={bill.id}
            className={styles.bill}
          >
            <div className={styles.left}>
              <div className={styles.icon}>
                <FiCreditCard />
              </div>

              <div className={styles.info}>
                <h4>{bill.description}</h4>

                <span>{bill.id}</span>

                <small>{bill.date}</small>
              </div>
            </div>

            <div className={styles.right}>
              <strong>{bill.amount}</strong>

              <span
                className={`${styles.badge} ${
                  styles[
                    bill.status.toLowerCase()
                  ]
                }`}
              >
                {bill.status}
              </span>

              <button
                className={styles.download}
              >
                <FiDownload />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}