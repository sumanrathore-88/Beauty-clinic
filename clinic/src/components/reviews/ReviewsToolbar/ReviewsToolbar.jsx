"use client";

import {
  FiSearch,
  FiChevronDown,
} from "react-icons/fi";

import {
  treatmentOptions,
  ratingOptions,
} from "../reviewsData";

import styles from "./ReviewsToolbar.module.scss";

export default function ReviewsToolbar({
  search,
  setSearch,
  treatment,
  setTreatment,
  rating,
  setRating,
  activeTab = "all",
  setActiveTab = () => {},
}) {
  return (
    <>
      <div className={styles.top}>
        <div className={styles.tabs}>
          <button
            className={
              activeTab === "all"
                ? styles.active
                : ""
            }
            onClick={() =>
              setActiveTab("all")
            }
          >
            All Reviews
          </button>

          <button
            className={
              activeTab ===
              "published"
                ? styles.active
                : ""
            }
            onClick={() =>
              setActiveTab(
                "published"
              )
            }
          >
            Published
          </button>

          <button
            className={
              activeTab ===
              "archived"
                ? styles.active
                : ""
            }
            onClick={() =>
              setActiveTab(
                "archived"
              )
            }
          >
            Archived
          </button>
        </div>

        <div className={styles.right}>
          <div className={styles.search}>
            <FiSearch />

            <input
              type="text"
              placeholder="Search review"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />
          </div>

          <div className={styles.select}>
            <select
              value={rating}
              onChange={(e) =>
                setRating(
                  e.target.value
                )
              }
            >
              {ratingOptions.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>

            <FiChevronDown />
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.showing}>
          <span>Showing</span>

          <div className={styles.select}>
            <select
              value={treatment}
              onChange={(e) =>
                setTreatment(
                  e.target.value
                )
              }
            >
              {treatmentOptions.map(
                (item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                )
              )}
            </select>

            <FiChevronDown />
          </div>

          <span>out of 638</span>
        </div>
      </div>
    </>
  );
}