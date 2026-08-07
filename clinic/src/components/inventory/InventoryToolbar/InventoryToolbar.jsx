"use client";

import {
  FiSearch,
  FiDownload,
  FiPlus,
} from "react-icons/fi";

import styles from "./InventoryToolbar.module.scss";

export default function InventoryToolbar({
  search = "",
  setSearch = () => {},
  category = "All",
  setCategory = () => {},
  status = "All",
  setStatus = () => {},
  onAdd = () => {},
}) {
  return (
    <section className={styles.toolbar}>
      <div className={styles.left}>
        <div className={styles.search}>
          <FiSearch />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option value="All">
            All Categories
          </option>

          <option value="Skincare">
            Skincare
          </option>

          <option value="Injectable">
            Injectable
          </option>

          <option value="Facial">
            Facial
          </option>

          <option value="Equipment">
            Equipment
          </option>
        </select>

        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value)
          }
        >
          <option value="All">
            All Status
          </option>

          <option value="In Stock">
            In Stock
          </option>

          <option value="Low Stock">
            Low Stock
          </option>

          <option value="Out of Stock">
            Out of Stock
          </option>
        </select>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.export}
        >
          <FiDownload />

          Export
        </button>

        <button
          type="button"
          className={styles.add}
          onClick={onAdd}
        >
          <FiPlus />

          Add Product
        </button>
      </div>
    </section>
  );
}