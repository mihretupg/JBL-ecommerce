import React, { useState, useRef } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartSidebar from "./components/CartSidebar";
import { motion } from "framer-motion";
import Home from "./pages/home";
import Shop from "./pages/shop";
import Personalize from "./pages/personalize";
import Headphones from "./pages/headphones";
import Earbuds from "./pages/earbuds";
import Brands from "./components/brands";
import Footer from "./components/footer";
import Portable from "./pages/portable";
import ProAudio from "./pages/proAudio";
import Gaming from "./pages/gaming";
import CarAndMarine from "./pages/carandmarine";
import HomeAudio from "./pages/homeaudio";
import "./index.css";

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [flyingProduct, setFlyingProduct] = useState(null);
  const cartButtonRef = useRef();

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
    <Router>
      <Navbar
        cartCount={cart.length}
        onCartClick={() => setIsCartOpen(true)}
        cartButtonRef={cartButtonRef}
      />

      <Routes>
        <Route path="/" element={<Home handleFlyToCart={handleFlyToCart} />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/personalize" element={<Personalize />} />
        <Route path="/portable" element={<Portable />} />
        <Route path="/proaudio" element={<ProAudio />} />
        <Route path="/gaming" element={<Gaming />} />
        <Route path="/carandmarine" element={<CarAndMarine />} />
        <Route path="/homeaudio" element={<HomeAudio />} />
        <Route path="/headphones" element={<Headphones />} />
        <Route path="/earbuds" element={<Earbuds />} />
      </Routes>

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

      <Brands />
      <Footer />
    </Router>
  );
}

export default App;
