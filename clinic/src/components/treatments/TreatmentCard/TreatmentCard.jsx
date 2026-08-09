"use client";

import Image from "next/image";
import Link from "next/link";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  addToWishlist,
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
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import { toast } from "react-toastify";

import styles from "./TreatmentCard.module.scss";

export default function TreatmentCard({
  treatment,
  onEdit,
  onDelete,
}) {
  const dispatch = useDispatch();

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const handleWishlist = () => {
    const exists = wishlistItems.find(
      (item) => item.id === treatment.id
    );

    if (exists) {
      toast.info(
        "Already added to Wishlist ❤️"
      );
      return;
    }

    dispatch(addToWishlist(treatment));

    toast.success(
      "Added to Wishlist ❤️"
    );
  };

  const handleCart = () => {
    dispatch(addToCart(treatment));

    toast.success(
      "Added to Cart 🛒"
    );
  };

  return (
    <article className={styles.card}>
      {/* Image */}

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

        <span className={styles.category}>
          {treatment.category}
        </span>

        <div className={styles.overlay}>
          <button
            type="button"
            title="Wishlist"
            onClick={handleWishlist}
          >
            <FiHeart />
          </button>

          <button
            type="button"
            title="Add To Cart"
            onClick={handleCart}
          >
            <FiShoppingCart />
          </button>
        </div>
      </div>

      {/* Content */}

      <div className={styles.content}>
        <h3>{treatment.name}</h3>

        <p>{treatment.description}</p>

        {/* Info */}

        <div className={styles.info}>
          <div>
            <FiClock />

            <span>
              {treatment.duration}
            </span>
          </div>

          <div>
            <FiStar />

            <span>
              {treatment.rating}
            </span>
          </div>
        </div>

        {/* Doctors */}

        <div className={styles.doctors}>
          <FiUsers />

          <span>
            {Array.isArray(
              treatment.doctors
            )
              ? treatment.doctors.join(", ")
              : treatment.doctors}
          </span>
        </div>

        {/* Price */}

        <div className={styles.price}>
          ${treatment.price}
        </div>

        {/* View */}

        <div className={styles.footer}>
          <Link
            href={`/treatments/${treatment.id}`}
            className={styles.view}
          >
            <FiEye />

            <span>View</span>
          </Link>
        </div>

        {/* User Actions */}

        <div className={styles.userActions}>
          <button
            type="button"
            className={styles.wishlist}
            onClick={handleWishlist}
          >
            <FiHeart />

            Wishlist
          </button>

          <button
            type="button"
            className={styles.cart}
            onClick={handleCart}
          >
            <FiShoppingCart />

            Add to Cart
          </button>
        </div>

        {/* Admin Actions */}

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.edit}
            onClick={() =>
              onEdit?.(treatment)
            }
          >
            <FiEdit2 />

            Edit
          </button>

          <button
            type="button"
            className={styles.delete}
            onClick={() =>
              onDelete?.(treatment)
            }
          >
            <FiTrash2 />

            Delete
          </button>
        </div>
      </div>
    </article>
  );
}