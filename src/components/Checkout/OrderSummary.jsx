import React from "react";
import { useCartStore } from "../state/UserCartStore";

const OrderSummary = () => {
  const { items } = useCartStore();

  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = subtotal > 0 ? 500 : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <section className="p-6 text-center">
        <p className="text-gray-600 text-lg">Your cart is empty 🛒</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="cart-summary">
      <h2 id="cart-summary" className="text-xl font-semibold text-gray-800 mb-4">
        Order Summary
      </h2>
      <div className="space-y-4">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex items-center justify-between border-b pb-3 last:border-none"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.image}
                alt={`${item.name} product image`}
                className="w-16 h-16 rounded-lg object-cover shadow-sm"
                loading="lazy"
              />
              <div>
                <h3 className="text-gray-800 font-medium">{item.name}</h3>
                <p className="text-sm text-gray-500">Qty: {item.qty}</p>
              </div>
            </div>
            <p className="text-gray-700 font-medium">
              Rs {(item.price * item.qty).toLocaleString()}
            </p>
          </article>
        ))}
      </div>

      {/* Subtotal & Total */}
      <div className="mt-6 space-y-2 border-t pt-4">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>Rs {subtotal.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          <span>Rs {shipping.toLocaleString()}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold text-gray-800">
          <span>Total</span>
          <span>Rs {total.toLocaleString()}</span>
        </div>
      </div>
    </section>
  );
};

export default OrderSummary;
