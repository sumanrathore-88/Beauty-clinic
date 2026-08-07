"use client";

import {
  FiArrowUp,
  FiArrowDown,
} from "react-icons/fi";

import {
  summaryCards,
} from "../paymentsData";

import styles from "./PaymentsSummary.module.scss";

export default function PaymentsSummary({
  payments,
}) {
  const totalInvoices = payments.length;

  const paidInvoices = payments.filter(
    (item) => item.status === "Paid"
  ).length;

  const pendingInvoices =
    payments.filter(
      (item) =>
        item.status === "Pending"
    ).length;

  const overdueInvoices =
    payments.filter(
      (item) =>
        item.status === "Overdue"
    ).length;

  const values = {
    "Total Invoice": totalInvoices,
    "Paid Invoice": paidInvoices,
    Pending: pendingInvoices,
    Overdue: overdueInvoices,
  };

  return (
    <section className={styles.summary}>
      {summaryCards.map((card) => (
        <article
          key={card.id}
          className={`${styles.card} ${
            card.color === "green"
              ? styles.green
              : styles.pink
          }`}
        >
          <div className={styles.left}>
            <span className={styles.line} />

            <div>
              <h5>{card.title}</h5>

              <h2>
                {values[card.title]}
              </h2>
            </div>
          </div>

          <div className={styles.right}>
            <div className={styles.badge}>
              {card.trend === "up" ? (
                <FiArrowUp />
              ) : (
                <FiArrowDown />
              )}

              <span>
                {card.change}
              </span>
            </div>

            <small>
              vs last month
            </small>
          </div>
        </article>
      ))}
    </section>
  );
}