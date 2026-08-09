"use client";

import { FiTrash2 } from "react-icons/fi";

import styles from "./DeletePatientModal.module.scss";

export default function DeletePatientModal({
  patient,
  onClose,
  onDelete,
}) {
  if (!patient) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.icon}>
          <FiTrash2 />
        </div>

        <h2>Delete Patient</h2>

        <p>
          Are you sure you want to delete
          <strong> {patient.name}</strong>?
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
            Delete Patient
          </button>
        </div>
      </div>
    </div>
  );
}