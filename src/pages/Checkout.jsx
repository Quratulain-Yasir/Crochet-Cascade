// Checkout.jsx
import React from "react";
import OrderSummary from "../components/Checkout/OrderSummary";
import AddressForm from "../components/Checkout/AddressForm";
import PaymentMethod from "../components/Checkout/PaymentMethod";

const Checkout = () => {
  const handlePlaceOrder = async (method) => {
    try {
      const res = await fetch("http://localhost:5000/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, amount: 2000 }), // amount from cart
      });
      const data = await res.json();

      if (data.redirectUrl) {
        window.location.href = data.redirectUrl; // Redirect to JazzCash/Easypaisa sandbox
      }
    } catch (err) {
      console.error("Payment initiation failed", err);
    }
  };

  return (
    <main className="max-w-5xl mx-auto p-6 grid md:grid-cols-2 gap-8">
      <OrderSummary />
      <div className="space-y-8">
        <AddressForm />
        <PaymentMethod />
        <button
          onClick={() => handlePlaceOrder("jazzcash")} // example jazzcash
          className="w-full bg-indigo-600 text-white py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Place Order
        </button>
      </div>
    </main>
  );
};

export default Checkout;
