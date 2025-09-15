import React from "react";
import { useCartStore } from "../../components/state/UserCartStore"; 
import { FaTrashAlt } from 'react-icons/fa';
const CartItem = () => {
  const { items, removeItem, updateQty } = useCartStore();

  if (items.length === 0) {
    return (
      <section className="p-6 text-center">
        <p className="text-gray-600 text-lg">Your cart is empty 🛒</p>
      </section>
    );
  }

  return (
    <section className="p-4 space-y-4" aria-label="Shopping Cart Items">
      {items.map((item) => (
        <article
          key={item.id}
          className="flex items-center gap-4 border-b pb-4 last:border-none"
        >
          <img
            src={item.image}
            alt={`${item.name} product image`}
            className="w-20 h-20 object-cover rounded-lg shadow-sm"
            loading="lazy"
          />
          {/* Product Info */}
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
            <p className="text-sm text-gray-500">{item.speciality}</p>
            <p className="mt-1 font-medium text-gray-700">Rs {item.price}</p>

            {/* Quantity Controls */}
            <div className="mt-2 flex items-center gap-2">
              <button
                className="px-2 py-1 border rounded hover:bg-gray-100"
                onClick={() => updateQty(item.id, item.qty - 1)}
                aria-label={`Decrease Qty of ${item.name}`}
              >
                -
              </button>
              <span className="px-3">{item.qty}</span>
              <button
                className="px-2 py-1 border rounded hover:bg-gray-100"
                onClick={() => updateQty(item.id, item.qty + 1)}
                aria-label={`Increase Qty of ${item.name}`}
              >
                +
              </button>
                                    {/* remove item */}
          <button
            className="text-red-500 hover:text-red-700 text-sm py-3"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.name} from cart`}
          ><FaTrashAlt size={20} /></button>
            </div>

          </div>

        </article>
      ))}
    </section>
  );
};

export default CartItem;
