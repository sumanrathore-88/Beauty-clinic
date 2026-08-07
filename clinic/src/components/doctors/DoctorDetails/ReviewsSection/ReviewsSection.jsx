"use client";

import Image from "next/image";
import { FiStar } from "react-icons/fi";

import reviewsData from "./reviewsData";

import styles from "./ReviewsSection.module.scss";

export default function ReviewsSection() {
  return (
    <section className={styles.card}>
      <div className={styles.header}>
        <h3>Patient Reviews</h3>

        <button>View All</button>
      </div>

      <div className={styles.list}>
        {reviewsData.map((review) => (
          <div
            key={review.id}
            className={styles.review}
          >
            <div className={styles.top}>
              <div className={styles.user}>
                <Image
                  src={review.image}
                  alt={review.name}
                  width={52}
                  height={52}
                />

                <div>
                  <h4>{review.name}</h4>

                  <span>{review.date}</span>
                </div>
              </div>

              <div className={styles.rating}>
                {[...Array(review.rating)].map((_, index) => (
                  <FiStar key={index} />
                ))}
              </div>
            </div>

            <p>{review.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}