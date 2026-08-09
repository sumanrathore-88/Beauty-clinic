"use client";

import Image from "next/image";

import {
  FiCheck,
  FiEye,
  FiTrash2,
} from "react-icons/fi";

import {
  FaStar,
  FaRegStar,
} from "react-icons/fa";

import styles from "./ReviewCard.module.scss";

export default function ReviewCard({
  review,
  selected,
  onSelect,
  onArchive,
  onView,
  onDelete,
}) {
  return (
    <article
      className={`${styles.card} ${
        selected ? styles.selected : ""
      }`}
    >
      {/* Checkbox */}
      <button
        type="button"
        className={styles.checkbox}
        onClick={() =>
          onSelect(review.id)
        }
      >
        {selected && <FiCheck />}
      </button>

      {/* Avatar */}
      <div className={styles.avatar}>
        <Image
          src={review.avatar}
          alt={review.patient}
          width={72}
          height={72}
        />
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.header}>
          <h3>{review.patient}</h3>

          <span>
            {review.date},{" "}
            {review.time}
          </span>
        </div>

        <p>{review.review}</p>
      </div>

      {/* Treatment */}
      <div className={styles.treatment}>
        <small>Treatment</small>

        <strong>
          {review.treatment}
        </strong>
      </div>

      {/* Rating */}
      <div className={styles.rating}>
        {Array.from(
          { length: 5 },
          (_, index) =>
            index < review.rating ? (
              <FaStar
                key={index}
              />
            ) : (
              <FaRegStar
                key={index}
              />
            )
        )}
      </div>

      {/* Actions */}
      <div className={styles.actions}>
        <button
          className={styles.archive}
          onClick={() =>
            onArchive(review.id)
          }
        >
          {review.archived
            ? "Restore"
            : "Archive"}
        </button>

        <button
          className={styles.icon}
          onClick={() =>
            onView(review)
          }
          aria-label="View Review"
        >
          <FiEye />
        </button>

        <button
          className={styles.icon}
          onClick={() =>
            onDelete(review)
          }
          aria-label="Delete Review"
        >
          <FiTrash2 />
        </button>
      </div>
    </article>
  );
}