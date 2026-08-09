"use client";

import Image from "next/image";

import { useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "@/store/slices/cartSlice";

import {
  FiMinus,
  FiPlus,
  FiTrash2,
  FiClock,
  FiStar,
} from "react-icons/fi";

import { toast } from "react-toastify";

import styles from "./CartItem.module.scss";

export default function CartItem({
  treatment,
}) {
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(
      increaseQuantity(
        treatment.id
      )
    );
  };

  const handleDecrease = () => {
    dispatch(
      decreaseQuantity(
        treatment.id
      )
    );
  };

  const handleRemove = () => {
    dispatch(
      removeFromCart(
        treatment.id
      )
    );

    toast.success(
      "Removed from Cart 🗑️"
    );
  };

  return (
    <article className={styles.card}>
      <div className={styles.image}>
        <Image
          src={treatment.image}
          alt={treatment.name}
          fill
          sizes="160px"
        />
      </div>

      <div className={styles.content}>
        <h3>{treatment.name}</h3>

        <p>{treatment.description}</p>

        <div className={styles.meta}>
          <span>
            <FiClock />
            {treatment.duration}
          </span>

          <span>
            <FiStar />
            {treatment.rating}
          </span>
        </div>

        <div className={styles.bottom}>
          <div className={styles.quantity}>
            <button
              type="button"
              onClick={
                handleDecrease
              }
            >
              <FiMinus />
            </button>

            <span>
              {treatment.quantity}
            </span>

            <button
              type="button"
              onClick={
                handleIncrease
              }
            >
              <FiPlus />
            </button>
          </div>

          <div className={styles.price}>
            $
            {(
              treatment.price *
              treatment.quantity
            ).toFixed(2)}
          </div>
        </div>
      </div>

      <button
        type="button"
        className={styles.remove}
        onClick={handleRemove}
      >
        <FiTrash2 />
      </button>
    </article>
  );
}