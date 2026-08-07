"use client";

import { FiTrash2 } from "react-icons/fi";

import styles from "./DeleteDoctorModal.module.scss";

export default function DeleteDoctorModal({
  doctor,
  onClose,
  onDelete,
}) {
  if (!doctor) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.icon}>
          <FiTrash2 />
        </div>

        <h2>Delete Doctor</h2>

        <p>
          Are you sure you want to delete
          <strong> {doctor.name}</strong>?
        </p>

        <span>
          This action cannot be undone.
        </span>

        <div className={styles.actions}>
          <button
            className={styles.cancel}
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className={styles.delete}
            onClick={onDelete}
          >
            Delete Doctor
          </button>
        </div>
      </div>
    </div>
  );
}