"use client";

import {
  FiAlertTriangle,
} from "react-icons/fi";

import styles from "./DeleteSurgeryModal.module.scss";

export default function DeleteSurgeryModal({
  surgery,
  onClose,
  onDelete,
}) {
  if (!surgery) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.icon}>
          <FiAlertTriangle />
        </div>

        <h2>Delete Surgery</h2>

        <p>
          Are you sure you want to delete this
          surgery schedule?
        </p>

        <div className={styles.info}>
          <h4>{surgery.surgery}</h4>

          <span>
            {surgery.doctor}
          </span>

          <small>
            {surgery.day} • {surgery.time}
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
            Delete Surgery
          </button>
        </div>
      </div>
    </div>
  );
}