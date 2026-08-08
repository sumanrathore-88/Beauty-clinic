"use client";

export default function BookingSummary() {
  const items = [
    {
      name: "Facial Treatment",
      quantity: 1,
      price: 1500,
    },
    {
      name: "Skin Care Treatment",
      quantity: 1,
      price: 2000,
    },
  ];

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="booking-summary">
      <h2>Booking Summary</h2>

      <div className="summary-items">
        {items.map((item) => (
          <div className="summary-item" key={item.name}>
            <div>
              <h4>{item.name}</h4>
              <span>Qty: {item.quantity}</span>
            </div>

            <strong>₹{item.price.toLocaleString()}</strong>
          </div>
        ))}
      </div>

      <div className="summary-total">
        <span>Subtotal</span>
        <strong>₹{subtotal.toLocaleString()}</strong>
      </div>

      <div className="summary-total">
        <span>Tax</span>
        <strong>₹0</strong>
      </div>

      <div className="summary-grand-total">
        <span>Total</span>
        <strong>₹{subtotal.toLocaleString()}</strong>
      </div>
    </div>
  );
}