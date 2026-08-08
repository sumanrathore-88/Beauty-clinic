"use client";

import { useState } from "react";

export default function PaymentMethod() {
  const [paymentMethod, setPaymentMethod] = useState("cod");

  return (
    <div className="payment-method">
      <h2>Payment Method</h2>

      <label className="payment-option">
        <input
          type="radio"
          name="payment"
          value="cod"
          checked={paymentMethod === "cod"}
          onChange={(e) => setPaymentMethod(e.target.value)}
        />

        <div>
          <strong>Cash on Delivery</strong>
          <p>Pay when your booking is completed.</p>
        </div>
      </label>
    </div>
  );
}