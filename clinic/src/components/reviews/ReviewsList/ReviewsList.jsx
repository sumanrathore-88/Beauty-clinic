"use client";

import ReviewCard from "../ReviewCard/ReviewCard";

import styles from "./ReviewsList.module.scss";

export default function ReviewsList({
  reviews,
  selectedReviews,
  setSelectedReviews,
  onArchive,
  onView,
  onDelete,
}) {
  const handleSelect = (id) => {
    setSelectedReviews((prev) =>
      prev.includes(id)
        ? prev.filter(
            (item) => item !== id
          )
        : [...prev, id]
    );
  };

  return (
    <div className={styles.list}>
      {reviews.length > 0 ? (
        reviews.map((review) => (
          <ReviewCard
            key={review.id}
            review={review}
            selected={selectedReviews.includes(
              review.id
            )}
            onSelect={handleSelect}
            onArchive={onArchive}
            onView={onView}
            onDelete={onDelete}
          />
        ))
      ) : (
        <div className={styles.empty}>
          No reviews found.
        </div>
      )}
    </div>
  );
}