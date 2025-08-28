import React, { useState, useRef } from "react";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import Hero from "./components/Hero";

import Collections from "./components/collections";
import { products } from "./data/products";
import { collectionLists } from "./data/collectionLists";
import ProductCard from "./components/ProductCard";
import { motion } from "framer-motion";
import "./index.css";
import Brands from "./components/brands";
import Footer from "./components/footer";

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingProduct, setFlyingProduct] = useState(null);
  const cartButtonRef = useRef();

  // Filter products by search term
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Cart functions
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const adjustQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleFlyToCart = (e, product) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cartRect = cartButtonRef.current.getBoundingClientRect();
    setFlyingProduct({
      product,
      start: {
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height,
      },
      end: { x: cartRect.left, y: cartRect.top, width: 30, height: 30 },
    });
    addToCart(product);
  };

  return (
    <div>
      <Navbar
        cartCount={cart.length}
        onCartClick={() => setIsCartOpen(true)}
        cartButtonRef={cartButtonRef}
      />
      <Hero />

      <div className="p-4">
        <Collections />
      </div>

      <div className="p-10">
        {/* Optional Search Input */}
        {/* <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search JBL models..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded px-4 py-2 max-w-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div> */}
        <h1 className="text-2xl font-bold text-center mb-6">All Products</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              handleFlyToCart={handleFlyToCart}
            />
          ))}
        </div>
      </div>

      <CartSidebar
        isOpen={isCartOpen}
        cart={cart}
        removeFromCart={removeFromCart}
        adjustQuantity={adjustQuantity}
        onClose={() => setIsCartOpen(false)}
      />

      {/* Flying Product Animation */}
      {flyingProduct && (
        <motion.img
          src={flyingProduct.product.image}
          initial={{
            x: flyingProduct.start.x,
            y: flyingProduct.start.y,
            width: flyingProduct.start.width,
            height: flyingProduct.start.height,
            position: "fixed",
            zIndex: 1000,
          }}
          animate={{
            x: flyingProduct.end.x,
            y: flyingProduct.end.y,
            width: flyingProduct.end.width,
            height: flyingProduct.end.height,
            opacity: 0,
          }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          onAnimationComplete={() => setFlyingProduct(null)}
        />
      )}
      <div className="">
        <Brands />
      </div>
      <Footer />
    </div>
  );
}

export default App;
