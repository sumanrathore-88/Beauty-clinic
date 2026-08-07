"use client";

import { useState } from "react";

import { FiCheck } from "react-icons/fi";

import categoryData from "../categoryData";

import styles from "./CategoryFilter.module.scss";

export default function CategoryFilter({
  selectedCategories,
  setSelectedCategories,
}) {
  const [categories] = useState(categoryData);

  const toggleCategory = (category) => {
    if (
      selectedCategories.includes(category)
    ) {
      setSelectedCategories(
        selectedCategories.filter(
          (item) => item !== category
        )
      );
    } else {
      setSelectedCategories([
        ...selectedCategories,
        category,
      ]);
    }
  };

  return (
    <div className={styles.wrapper}>
      {categories.map((item) => {
        const active =
          selectedCategories.includes(
            item.value
          );

        return (
          <button
            key={item.id}
            type="button"
            className={`${styles.chip} ${
              active
                ? styles.active
                : ""
            }`}
            onClick={() =>
              toggleCategory(item.value)
            }
          >
            <span
              className={styles.checkbox}
            >
              {active && <FiCheck />}
            </span>

            <span className={styles.label}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}