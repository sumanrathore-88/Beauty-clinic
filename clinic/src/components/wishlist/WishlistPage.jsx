"use client";

import { useSelector } from "react-redux";

import styles from "./WishlistPage.module.scss";

import WishlistCard from "./WishlistCard";

export default function WishlistPage() {
  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Wishlist</h1>

          <p>
            Manage your favourite treatments.
          </p>
        </div>

        <div className={styles.count}>
          {wishlistItems.length} Item
          {wishlistItems.length !== 1
            ? "s"
            : ""}
        </div>
      </div>

      {wishlistItems.length === 0 ? (
        <div className={styles.empty}>
          <h2>
            Your wishlist is empty ❤️
          </h2>

          <p>
            Add treatments to your
            wishlist to see them here.
          </p>
        </div>
      ) : (
        <div className={styles.grid}>
          {wishlistItems.map(
            (treatment) => (
              <WishlistCard
                key={treatment.id}
                treatment={treatment}
              />
            )
          )}
        </div>
      )}
    </section>
  );
}