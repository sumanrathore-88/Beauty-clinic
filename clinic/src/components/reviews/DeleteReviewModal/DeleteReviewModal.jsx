"use client";

import {
  FiTrash2,
  FiX,
} from "react-icons/fi";

import styles from "./DeleteReviewModal.module.scss";

export default function DeleteReviewModal({
  review,
  onClose,
  onDelete,
}) {
  if (!review) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
        >
          <FiX />
        </button>

        <div className={styles.icon}>
          <FiTrash2 />
        </div>

        <h2>Delete Review</h2>

        <p>
          Are you sure you want to delete the
          review from
          <strong> {review.patient}</strong>?
        </p>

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
            Delete Review
          </button>
        </div>
      </div>
    </div>
  );
}