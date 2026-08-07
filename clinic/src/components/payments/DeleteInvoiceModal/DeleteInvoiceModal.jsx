"use client";

import styles from "./DeleteInvoiceModal.module.scss";

export default function DeleteInvoiceModal({
  invoice,
  onClose,
  onDelete,
}) {
  if (!invoice) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.icon}>
          🗑️
        </div>

        <h2>Delete Invoice</h2>

        <p>
          Are you sure you want to delete
          this invoice?
        </p>

        <div className={styles.details}>
          <span>
            <strong>ID :</strong>{" "}
            {invoice.id}
          </span>

          <span>
            <strong>Patient :</strong>{" "}
            {invoice.patient}
          </span>

          <span>
            <strong>Amount :</strong> $
            {invoice.amount}
          </span>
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
            Delete Invoice
          </button>
        </div>
      </div>
    </div>
  );
}