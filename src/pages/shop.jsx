import React, { useState, useRef } from "react";
import Navbar from "../components/Navbar";
import CartSidebar from "../components/CartSidebar";
import { motion } from "framer-motion";

import Home from "./home"; // import home if needed
import Personalize from "./personalize";
import Headphones from "./headphones";
import Earbuds from "./earbuds";
import Brands from "../components/brands";
import Footer from "../components/footer";
import Portable from "./portable";
import ProAudio from "./proAudio";
import Gaming from "./gaming";
import CarAndMarine from "./carandmarine";
import HomeAudio from "./homeaudio";
import ProductCard from "../components/ProductCard";
import HomeShop from "./homeShop";

function Shop() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingProduct, setFlyingProduct] = useState(null);
  const cartButtonRef = useRef();

  // Cart functions
  const addToCart = (product) => {
    /* same as before */
  };
  const removeFromCart = (id) => {
    /* same as before */
  };
  const adjustQuantity = (id, quantity) => {
    /* same as before */
  };
  const handleFlyToCart = (e, product) => {
    /* same as before */
  };

  return (
    <div>
      {/* Here you can render Shop-specific content */}

      {/* Products grid or categories here */}

      <HomeShop handleFlyToCart={handleFlyToCart} />

      <CartSidebar
        isOpen={isCartOpen}
        cart={cart}
        removeFromCart={removeFromCart}
        adjustQuantity={adjustQuantity}
        onClose={() => setIsCartOpen(false)}
      />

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
    </div>
  );
}

export default Shop;
