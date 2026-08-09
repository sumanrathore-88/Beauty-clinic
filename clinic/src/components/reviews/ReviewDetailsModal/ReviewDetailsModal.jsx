"use client";

import Image from "next/image";

import {
  FiStar,
  FiX,
} from "react-icons/fi";

import styles from "./ReviewDetailsModal.module.scss";

export default function ReviewDetailsModal({
  review,
  onClose,
}) {
  if (!review) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          className={styles.close}
          onClick={onClose}
        >
          <FiX />
        </button>

        <div className={styles.header}>
          <Image
            src={review.avatar}
            alt={review.patient}
            width={80}
            height={80}
          />

          <div>
            <h2>{review.patient}</h2>

            <p>{review.doctor}</p>
          </div>
        </div>

        <div className={styles.body}>
          <div className={styles.item}>
            <span>Treatment</span>

            <strong>
              {review.treatment}
            </strong>
          </div>

          <div className={styles.item}>
            <span>Date</span>

            <strong>
              {review.date}
            </strong>
          </div>

          <div className={styles.item}>
            <span>Time</span>

            <strong>
              {review.time}
            </strong>
          </div>

          <div className={styles.item}>
            <span>Status</span>

            <strong>
              {review.status}
            </strong>
          </div>

          <div className={styles.item}>
            <span>Rating</span>

            <div className={styles.rating}>
              {Array.from({
                length: review.rating,
              }).map((_, index) => (
                <FiStar key={index} />
              ))}
            </div>
          </div>

          <div className={styles.review}>
            <h4>Review</h4>

            <p>{review.review}</p>
          </div>
        </div>

        <div className={styles.footer}>
          <button
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}