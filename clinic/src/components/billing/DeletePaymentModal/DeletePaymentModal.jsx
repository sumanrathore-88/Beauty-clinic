"use client";

import { FiAlertTriangle } from "react-icons/fi";

import styles from "./DeletePaymentModal.module.scss";

export default function DeletePaymentModal({
  bill,
  onClose,
  onDelete,
}) {
  if (!bill) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.icon}>
          <FiAlertTriangle />
        </div>

        <h2>Delete Payment</h2>

        <p>
          Are you sure you want to delete this
          payment record?
          <br />
          This action cannot be undone.
        </p>

        <div className={styles.info}>
          <h4>{bill.id}</h4>

          <span>{bill.patient}</span>

          <small>
            ${bill.total} • {bill.status}
          </small>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cancel}
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            type="button"
            className={styles.delete}
            onClick={onDelete}
          >
            Delete Payment
          </button>
        </div>
      </div>
    </div>
  );
}