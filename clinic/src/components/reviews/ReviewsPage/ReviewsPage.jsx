"use client";

import { useEffect, useMemo, useState } from "react";

import ReviewsToolbar from "../ReviewsToolbar/ReviewsToolbar";
import ReviewsList from "../ReviewsList/ReviewsList";
import ReviewPagination from "../ReviewPagination/ReviewPagination";

import ReviewDetailsModal from "../ReviewDetailsModal/ReviewDetailsModal";
import DeleteReviewModal from "../DeleteReviewModal/DeleteReviewModal";

import reviewsData from "../reviewsData";

import styles from "./ReviewsPage.module.scss";

export default function ReviewsPage() {
  const [reviews, setReviews] =
    useState(reviewsData);

  const [search, setSearch] =
    useState("");

  const [treatment, setTreatment] =
    useState("All Treatments");

  const [rating, setRating] =
    useState("All Ratings");

  const [selectedReviews, setSelectedReviews] =
    useState([]);

  const [detailsReview, setDetailsReview] =
    useState(null);

  const [deleteReview, setDeleteReview] =
    useState(null);

  const [currentPage, setCurrentPage] =
    useState(1);

  const reviewsPerPage = 6;

  const filteredReviews = useMemo(() => {
    let data = [...reviews];

    if (search.trim()) {
      const keyword =
        search.toLowerCase();

      data = data.filter(
        (review) =>
          review.patient
            .toLowerCase()
            .includes(keyword) ||
          review.review
            .toLowerCase()
            .includes(keyword) ||
          review.treatment
            .toLowerCase()
            .includes(keyword)
      );
    }

    if (
      treatment !==
      "All Treatments"
    ) {
      data = data.filter(
        (review) =>
          review.treatment ===
          treatment
      );
    }

    if (
      rating !== "All Ratings"
    ) {
      const value =
        Number(rating[0]);

      data = data.filter(
        (review) =>
          review.rating === value
      );
    }

    return data;
  }, [
    reviews,
    search,
    treatment,
    rating,
  ]);

  useEffect(() => {
    setCurrentPage(1);
  }, [
    search,
    treatment,
    rating,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(
      filteredReviews.length /
        reviewsPerPage
    )
  );

  const paginatedReviews =
    filteredReviews.slice(
      (currentPage - 1) *
        reviewsPerPage,
      currentPage *
        reviewsPerPage
    );

  const handleArchive = (id) => {
    setReviews((prev) =>
      prev.map((review) =>
        review.id === id
          ? {
              ...review,
              archived:
                !review.archived,
            }
          : review
      )
    );
  };

  const handleDelete = () => {
    if (!deleteReview) return;

    setReviews((prev) =>
      prev.filter(
        (item) =>
          item.id !==
          deleteReview.id
      )
    );

    setDeleteReview(null);
  };

  return (
    <section className={styles.page}>
      <ReviewsToolbar
        search={search}
        setSearch={setSearch}
        treatment={treatment}
        setTreatment={setTreatment}
        rating={rating}
        setRating={setRating}
      />

      <ReviewsList
        reviews={paginatedReviews}
        selectedReviews={
          selectedReviews
        }
        setSelectedReviews={
          setSelectedReviews
        }
        onArchive={
          handleArchive
        }
        onView={
          setDetailsReview
        }
        onDelete={
          setDeleteReview
        }
      />

      <ReviewPagination
        currentPage={
          currentPage
        }
        totalPages={
          totalPages
        }
        setCurrentPage={
          setCurrentPage
        }
        totalItems={
          filteredReviews.length
        }
        itemsPerPage={
          reviewsPerPage
        }
      />

      <ReviewDetailsModal
        review={
          detailsReview
        }
        onClose={() =>
          setDetailsReview(
            null
          )
        }
      />

      <DeleteReviewModal
        review={
          deleteReview
        }
        onClose={() =>
          setDeleteReview(
            null
          )
        }
        onDelete={
          handleDelete
        }
      />
    </section>
  );
}