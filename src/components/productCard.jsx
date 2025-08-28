import React, { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

const ProductCard = ({ product, handleFlyToCart }) => {
  const [isAdded, setIsAdded] = useState(false);

  const onAdd = (e) => {
    handleFlyToCart(e, product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 500);
  };

  return (
    <motion.div className=" p-4 rounded hover:shadow transition">
      <div className="group relative rounded-xl p-4 shadow hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white">
        <div className="flex items-center justify-center overflow-hidden rounded-lg">
          <img
            src={product.image}
            alt={product.name}
            className="max-h-40 w-auto object-cover rounded-lg transform transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="mt-4">
          <h2 className="font-bold text-lg text-gray-900 group-hover:text-gray-800 transition-colors">
            {product.name}
          </h2>
          <p className="text-gray-500 text-sm">{product.category}</p>
          <p className="text-gray-800 font-semibold text-lg mt-1">
            ${product.price}
          </p>
        </div>

        <motion.button
          onClick={onAdd}
          whileTap={{ scale: 0.9 }}
          animate={isAdded ? { scale: [1, 1.3, 1] } : {}}
          className="mt-3 flex items-center justify-center gap-2 bg-neutral-800 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors duration-300 group-hover:shadow-md"
        >
          <ShoppingCart className="w-5 h-5" />
          {isAdded ? "Added!" : "Buy"}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
