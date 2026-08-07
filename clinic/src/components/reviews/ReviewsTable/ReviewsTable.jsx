"use client";

import Image from "next/image";

import {
  FiEye,
  FiTrash2,
  FiArchive,
  FiStar,
} from "react-icons/fi";

import styles from "./ReviewsTable.module.scss";

export default function ReviewsTable({
  reviews,
  onView,
  onArchive,
  onDelete,
}) {
  if (reviews.length === 0) {
    return (
      <div className={styles.empty}>
        <h2>No Reviews Found</h2>

        <p>
          No reviews match your
          search or filter.
        </p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th></th>
            <th>Patient</th>
            <th>Treatment</th>
            <th>Review</th>
            <th>Rating</th>
            <th>Status</th>
            <th>Date</th>
            <th className={styles.actionsHead}>
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {reviews.map((review) => (
            <tr key={review.id}>
              <td>
                <input
                  type="checkbox"
                />
              </td>

              <td>
                <div className={styles.patient}>
                  <Image
                    src={review.avatar}
                    alt={review.patient}
                    width={48}
                    height={48}
                  />

                  <div>
                    <h4>
                      {review.patient}
                    </h4>

                    <span>
                      {review.doctor}
                    </span>
                  </div>
                </div>
              </td>

              <td>
                {review.treatment}
              </td>

              <td>
                <p
                  className={
                    styles.review
                  }
                >
                  {review.review}
                </p>
              </td>

              <td>
                <div
                  className={
                    styles.rating
                  }
                >
                  <FiStar />

                  <span>
                    {review.rating}
                  </span>
                </div>
              </td>

              <td>
                <span
                  className={`${styles.badge} ${
                    styles[
                      review.status.toLowerCase()
                    ]
                  }`}
                >
                  {review.status}
                </span>
              </td>

              <td>
                <div
                  className={
                    styles.date
                  }
                >
                  <strong>
                    {review.date}
                  </strong>

                  <small>
                    {review.time}
                  </small>
                </div>
              </td>

              <td>
                <div
                  className={
                    styles.actions
                  }
                >
                  <button
                    type="button"
                    className={
                      styles.view
                    }
                    onClick={() =>
                      onView(review)
                    }
                  >
                    <FiEye />
                  </button>

                  <button
                    type="button"
                    className={
                      styles.archive
                    }
                    onClick={() =>
                      onArchive(
                        review.id
                      )
                    }
                  >
                    <FiArchive />
                  </button>

                  <button
                    type="button"
                    className={
                      styles.delete
                    }
                    onClick={() =>
                      onDelete(review)
                    }
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}