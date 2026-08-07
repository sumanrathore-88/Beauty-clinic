"use client";

import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import styles from "./DoctorPagination.module.scss";

export default function DoctorPagination({
  currentPage,
  totalPages,
  setCurrentPage,
  totalDoctors,
}) {
  const pages = Array.from(
    { length: totalPages },
    (_, i) => i + 1
  );

  return (
    <div className={styles.pagination}>
      <div className={styles.info}>
        Showing{" "}
        <strong>
          {Math.min(currentPage * 8, totalDoctors)}
        </strong>{" "}
        of <strong>{totalDoctors}</strong> Doctors
      </div>

      <div className={styles.pages}>
        <button
          disabled={currentPage === 1}
          onClick={() =>
            setCurrentPage((prev) => prev - 1)
          }
        >
          <FiChevronLeft />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={
              page === currentPage
                ? styles.active
                : ""
            }
          >
            {page}
          </button>
        ))}

        <button
          disabled={
            currentPage === totalPages
          }
          onClick={() =>
            setCurrentPage((prev) => prev + 1)
          }
        >
          <FiChevronRight />
        </button>
      </div>
    </div>
  );
}