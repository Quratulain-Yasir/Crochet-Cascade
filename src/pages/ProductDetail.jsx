import { useEffect, useState } from "react";
import { useCartStore } from "../components/state/UserCartStore";
import CartDrawer from "../components/Cart/CartDrawer";
import { useParams } from "react-router-dom";
import { products } from "../assets/assets";


export default function ProductPage() {
  
  const [productInfo, setProductInfo] = useState(null);
  const [isCartOpen, setCartOpen] = useState(false);
    const { id } = useParams(); // get id from url
  const { addItem } = useCartStore(); 

    const fetchProductInfo = async () => {
    const productInfo = products.find((product) => product._id === id);
    setProductInfo(productInfo);
  };

   

  const handleAddToCart = () => {
    addItem(productInfo);
    setCartOpen(true); // open drawer after adding
  };


    useEffect(() => {
    fetchProductInfo();
  }, [id]);

  return (
    productInfo && (
      <>
          <section
      className="flex flex-col md:flex-row items-center md:items-start justify-between p-6 md:p-12 gap-8"
      aria-labelledby="product-title"
    >
      {/* Product Image */}
      <div className="w-full md:w-1/2">
        <img
          src={productInfo.image} // Replace with actual image path
          alt="Loose Fit Hoodie in dark maroon color"
          className="w-full h-auto rounded-lg shadow-md"
        />
      </div>

      {/* Product Details */}
      <div className="w-full md:w-1/2">
        <h1 id="product-title" className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
          {productInfo.name}
        </h1>

        <p className="text-lg text-gray-600 mb-2">
          Rs. {productInfo.price}
        </p>

        <p className="text-sm text-gray-700 mb-4">
         <strong> Product Description : </strong> {productInfo.about}
        </p>

        <p className="text-sm text-gray-700 mb-4">
         <strong>Material : </strong> {productInfo.material}
        </p>
        <p className="text-sm text-green-700 mb-4">
         <strong>Sold : </strong> {productInfo.sold}
        </p>
        <p className="text-xs text-gray-500 mt-3">
          Speciality : <strong>{productInfo.speciality}</strong>
        </p>
<div className="flex flex-col p-5 gap-5">
          {/* Size Selector */}
<div className="flex flex-wrap gap-2">
  {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
    <button
      key={size}
      type="button"
      className="px-4 py-2 rounded border border-gray-300 bg-[#fdf6e3] text-gray-800 hover:bg-[#2F4F4F] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#2F4F4F] shadow-md"
    >
      {size}
    </button>
  ))}
</div>

        {/* Add to Cart Button */}
        <button
          type="button"
          className="cta-btn w-55 bounce font-semibold py-2 sm:py-3 px-5 sm:px-6 rounded-md flex justify-center hover:scale-105 transition-all duration-300 ease-in-out"
          aria-label="Add product to cart"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
</div>
      </div>
    </section>
    
       <CartDrawer isOpen={isCartOpen} onClose={()=> setCartOpen(false)} />
      </>

 
    )
   
  );
}
