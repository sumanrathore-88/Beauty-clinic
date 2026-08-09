"use client";

import Link from "next/link";

import { useDispatch, useSelector } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "@/store/slices/cartSlice";

import {
  FiPlus,
  FiMinus,
  FiTrash2,
  FiShoppingCart,
} from "react-icons/fi";

import styles from "./CartPage.module.scss";

export default function CartPage() {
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

  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1>Shopping Cart</h1>

          <p>
            Review your selected treatments
            before proceeding to checkout.
          </p>
        </div>
      </div>

      {!cartItems.length ? (
        <div className={styles.empty}>
          <FiShoppingCart />

          <h2>Your cart is empty</h2>

          <p>
            Add treatments to continue.
          </p>

          <Link
            href="/treatments"
            className={styles.shop}
          >
            Browse Treatments
          </Link>
        </div>
      ) : (
        <div className={styles.layout}>
          <div className={styles.items}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className={styles.card}
              >
                <img
                  src={item.image}
                  alt={item.name}
                />

                <div className={styles.info}>
                  <h3>{item.name}</h3>

                  <p>
                    {item.description}
                  </p>

                  <strong>
                    ${item.price}
                  </strong>
                </div>

                <div
                  className={styles.quantity}
                >
                  <button
                    onClick={() =>
                      dispatch(
                        decreaseQuantity(
                          item.id
                        )
                      )
                    }
                  >
                    <FiMinus />
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      dispatch(
                        increaseQuantity(
                          item.id
                        )
                      )
                    }
                  >
                    <FiPlus />
                  </button>
                </div>

                <div
                  className={styles.total}
                >
                  $
                  {(
                    item.price *
                    item.quantity
                  ).toFixed(2)}
                </div>

                <button
                  className={styles.remove}
                  onClick={() =>
                    dispatch(
                      removeFromCart(
                        item.id
                      )
                    )
                  }
                >
                  <FiTrash2 />
                </button>
              </div>
            ))}
          </div>

          <aside className={styles.summary}>
            <h2>Cart Summary</h2>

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
              className={`${styles.row} ${styles.totalRow}`}
            >
              <span>Total</span>

              <strong>
                ${total.toFixed(2)}
              </strong>
            </div>

            <Link
              href="/checkout"
              className={styles.checkout}
            >
              Proceed to Checkout
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}