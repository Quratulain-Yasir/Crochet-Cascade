import React from "react";
import { Route, Routes } from "react-router-dom"; 
import Footer from "./components/Footer"; 
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Checkout from "./pages/Checkout"; 
import ProductDetail from "./pages/ProductDetail";

const App = () => {
  return (
    <div className="bg-[#fdf1e7]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/products" element={<Products />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
