"use client";

import { useState } from "react";

import { FiX } from "react-icons/fi";

import { toast } from "react-toastify";

import styles from "./AddProductModal.module.scss";

const initialState = {
  name: "",
  category: "Skincare",
  brand: "",
  image: "",
  price: "",
  stock: "",
  supplier: "",
};

export default function AddProductModal({
  open,
  onClose,
  onSave,
}) {
  const [form, setForm] =
    useState(initialState);

  if (!open) return null;

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]:
        e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.brand ||
      !form.price
    ) {
      toast.error(
        "Please fill all required fields."
      );
      return;
    }

    const newProduct = {
      id: Date.now(),
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      status:
        Number(form.stock) === 0
          ? "Out of Stock"
          : Number(form.stock) < 20
          ? "Low Stock"
          : "In Stock",
    };

    onSave(newProduct);

    toast.success(
      "Product added successfully 🎉"
    );

    setForm(initialState);

    onClose();
  };

  return (
    <div
      className={styles.overlay}
      onClick={onClose}
    >
      <div
        className={styles.modal}
        onClick={(e) =>
          e.stopPropagation()
        }
      >
        <button
          className={styles.close}
          onClick={onClose}
        >
          <FiX />
        </button>

        <h2>Add Product</h2>

        <form
          onSubmit={handleSubmit}
        >
          <div className={styles.grid}>
            <div>
              <label>
                Product Name *
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Brand *
              </label>

              <input
                type="text"
                name="brand"
                value={form.brand}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Category
              </label>

              <select
                name="category"
                value={
                  form.category
                }
                onChange={
                  handleChange
                }
              >
                <option>
                  Skincare
                </option>
                <option>
                  Injectable
                </option>
                <option>
                  Facial
                </option>
                <option>
                  Equipment
                </option>
              </select>
            </div>

            <div>
              <label>
                Price
              </label>

              <input
                type="number"
                name="price"
                value={form.price}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Stock
              </label>

              <input
                type="number"
                name="stock"
                value={form.stock}
                onChange={
                  handleChange
                }
              />
            </div>

            <div>
              <label>
                Supplier
              </label>

              <input
                type="text"
                name="supplier"
                value={
                  form.supplier
                }
                onChange={
                  handleChange
                }
              />
            </div>

            <div
              className={
                styles.full
              }
            >
              <label>
                Image URL
              </label>

              <input
                type="text"
                name="image"
                value={form.image}
                onChange={
                  handleChange
                }
                placeholder="https://..."
              />
            </div>
          </div>

          <div
            className={
              styles.actions
            }
          >
            <button
              type="button"
              className={
                styles.cancel
              }
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className={
                styles.save
              }
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}