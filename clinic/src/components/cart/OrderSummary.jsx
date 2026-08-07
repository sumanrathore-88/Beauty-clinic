"use client";

import Link from "next/link";

import { useDispatch, useSelector } from "react-redux";

import { clearCart } from "@/store/slices/cartSlice";

import { toast } from "react-toastify";

import styles from "./OrderSummary.module.scss";

export default function OrderSummary() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.05;

  const total = subtotal + tax;

  const handlePlaceOrder = () => {
    if (!cartItems.length) {
      toast.error("Your cart is empty.");

      return;
    }

    dispatch(clearCart());

    toast.success(
      "Order placed successfully 🎉"
    );
  };

  return (
    <aside className={styles.card}>
      <h2>Order Summary</h2>

      <div className={styles.items}>
        {cartItems.map((item) => (
          <div
            key={item.id}
            className={styles.item}
          >
            <div>
              <h4>{item.name}</h4>

              <span>
                Qty : {item.quantity}
              </span>
            </div>

            <strong>
              $
              {(
                item.price *
                item.quantity
              ).toFixed(2)}
            </strong>
          </div>
        ))}
      </div>

      <div className={styles.summary}>
        <div className={styles.row}>
          <span>Subtotal</span>

          <strong>
            ${subtotal.toFixed(2)}
          </strong>
        </div>

        <div className={styles.row}>
          <span>Tax (5%)</span>

          <strong>
            ${tax.toFixed(2)}
          </strong>
        </div>

        <div
          className={`${styles.row} ${styles.total}`}
        >
          <span>Total</span>

          <strong>
            ${total.toFixed(2)}
          </strong>
        </div>
      </div>

      <button
        type="button"
        className={styles.placeOrder}
        onClick={handlePlaceOrder}
      >
        Place Order
      </button>

      <Link
        href="/cart"
        className={styles.back}
      >
        Back to Cart
      </Link>
    </aside>
  );
}