import React from "react";

const AddressForm = () => {
  return (
    <section aria-labelledby="address-form">
      <h2 id="address-form" className="text-xl font-semibold text-gray-800 mb-4">
        Shipping Details
      </h2>
      <form className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            required
            className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            required
            className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-700">
            Address
          </label>
          <textarea
            id="address"
            rows="3"
            required
            className="mt-1 w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
            placeholder="Enter your shipping address"
          ></textarea>
        </div>
      </form>
    </section>
  );
};

export default AddressForm;
