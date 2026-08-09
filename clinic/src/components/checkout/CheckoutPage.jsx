"use client";

import CheckoutForm from "@/components/checkout/CheckoutForm";
import BookingSummary from "@/components/checkout/BookingSummary";
import PaymentMethod from "@/components/checkout/PaymentMethod";

export default function CheckoutPage() {
  return (
    <main className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-grid">
        <div>
          <CheckoutForm />
          <PaymentMethod />
        </div>

        <BookingSummary />
      </div>
    </main>
  );
}