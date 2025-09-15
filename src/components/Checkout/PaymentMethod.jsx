import React, { useState } from "react";

const PaymentMethod = () => {
  const [method, setMethod] = useState("cod");

  return (
    <section aria-labelledby="payment-method">
      <h2 id="payment-method" className="text-xl font-semibold text-gray-800 mb-4">
        Payment Method
      </h2>
      <div className="space-y-3">
        {/* Cash on Delivery */}
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={method === "cod"}
            onChange={() => setMethod("cod")}
            className="text-indigo-600 focus:ring-indigo-500"
          />
          Cash on Delivery
        </label>

        {/* JazzCash */}
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="payment"
            value="jazzcash"
            checked={method === "jazzcash"}
            onChange={() => setMethod("jazzcash")}
            className="text-indigo-600 focus:ring-indigo-500"
          />
          JazzCash (Online Payment)
        </label>

        {/* Easypaisa */}
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="payment"
            value="easypaisa"
            checked={method === "easypaisa"}
            onChange={() => setMethod("easypaisa")}
            className="text-indigo-600 focus:ring-indigo-500"
          />
          Easypaisa (Online Payment)
        </label>

        {/* Credit/Debit Card */}
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name="payment"
            value="card"
            checked={method === "card"}
            onChange={() => setMethod("card")}
            className="text-indigo-600 focus:ring-indigo-500"
          />
          Credit / Debit Card
        </label>
      </div>
    </section>
  );
};

export default PaymentMethod;
