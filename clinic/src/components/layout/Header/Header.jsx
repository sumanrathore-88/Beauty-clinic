"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useSelector } from "react-redux";

import {
  FiSearch,
  FiBell,
  FiHeart,
  FiShoppingCart,
} from "react-icons/fi";

import styles from "./Header.module.scss";

const pageTitles = {
  "/dashboard": "Dashboard",
  "/patients": "Patients",
  "/doctors": "Doctors",
  "/appointments": "Appointments",
  "/treatments": "Treatments",
  "/reviews": "Reviews",
  "/payments": "Payments",
  "/billing": "Billing",
  "/inventory": "Inventory",
  "/messages": "Messages",
  "/wishlist": "Wishlist",
  "/cart": "Shopping Cart",
  "/surgery": "Surgery",
};

export default function Header() {
  const pathname = usePathname();

  const title = pageTitles[pathname] || "Dashboard";

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const wishlistItems = useSelector(
    (state) => state.wishlist.wishlistItems
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <h1>{title}</h1>

        <div className={styles.right}>
          <button
            type="button"
            className={styles.icon}
            aria-label="Search"
          >
            <FiSearch />
          </button>

          <button
            type="button"
            className={styles.icon}
            aria-label="Notifications"
          >
            <FiBell />
            <span className={styles.notificationDot} />
          </button>

          <Link
            href="/wishlist"
            className={styles.icon}
            aria-label="Wishlist"
          >
            <FiHeart />

            {wishlistItems.length > 0 && (
              <small>{wishlistItems.length}</small>
            )}
          </Link>

          <Link
            href="/cart"
            className={styles.icon}
            aria-label="Shopping Cart"
          >
            <FiShoppingCart />

            {cartCount > 0 && (
              <small>{cartCount}</small>
            )}
          </Link>

          <div className={styles.profile}>
            <Image
              src="https://i.pravatar.cc/80?img=32"
              alt="Admin"
              width={46}
              height={46}
            />

            <div className={styles.profileInfo}>
              <h4>Anahera Jones</h4>
              <p>Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}