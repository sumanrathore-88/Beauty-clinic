"use client";

import Image from "next/image";
import Link from "next/link";

import { useDispatch } from "react-redux";

import {
  removeFromWishlist,
} from "@/store/slices/wishlistSlice";

import {
  addToCart,
} from "@/store/slices/cartSlice";

import {
  FiHeart,
  FiShoppingCart,
  FiClock,
  FiStar,
  FiUsers,
  FiEye,
} from "react-icons/fi";

import { toast } from "react-toastify";

import styles from "./WishlistCard.module.scss";

export default function WishlistCard({
  treatment,
}) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(
      removeFromWishlist(
        treatment.id
      )
    );

    toast.success(
      "Removed from Wishlist ❤️"
    );
  };

  const handleAddToCart = () => {
    dispatch(addToCart(treatment));

    toast.success(
      "Added to Cart 🛒"
    );
  };

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={treatment.image}
          alt={treatment.name}
          fill
          className={styles.image}
          sizes="(max-width:768px)100vw,
                 (max-width:1200px)50vw,
                 33vw"
        />

        <button
          type="button"
          className={styles.remove}
          onClick={handleRemove}
        >
          <FiHeart />
        </button>
      </div>

      <div className={styles.content}>
        <span className={styles.category}>
          {treatment.category}
        </span>

        <h3>{treatment.name}</h3>

        <p>{treatment.description}</p>

        <div className={styles.info}>
          <div>
            <FiClock />

            {treatment.duration}
          </div>

          <div>
            <FiStar />

            {treatment.rating}
          </div>
        </div>

        <div className={styles.doctors}>
          <FiUsers />

          <span>
            {Array.isArray(
              treatment.doctors
            )
              ? treatment.doctors.join(
                  ", "
                )
              : treatment.doctors}
          </span>
        </div>

        <div className={styles.price}>
          ${treatment.price}
        </div>

        <div className={styles.buttons}>
          <Link
            href={`/treatments/${treatment.id}`}
            className={styles.view}
          >
            <FiEye />

            View
          </Link>

          <button
            type="button"
            className={styles.cart}
            onClick={handleAddToCart}
          >
            <FiShoppingCart />

            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}