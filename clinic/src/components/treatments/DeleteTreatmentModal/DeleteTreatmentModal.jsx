"use client";

import { FiAlertTriangle } from "react-icons/fi";

import styles from "./DeleteTreatmentModal.module.scss";

export default function DeleteTreatmentModal({
  treatment,
  onClose,
  onDelete,
}) {
  if (!treatment) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.icon}>
          <FiAlertTriangle />
        </div>

        <h2>Delete Treatment</h2>

        <p>
          Are you sure you want to delete this treatment?
          This action cannot be undone.
        </p>

        <div className={styles.info}>
          <h4>{treatment.name}</h4>

          <span>{treatment.category}</span>

          <small>
            ${treatment.price} • {treatment.duration}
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
            Delete Treatment
          </button>
        </div>
      </div>
    </div>
  );
}