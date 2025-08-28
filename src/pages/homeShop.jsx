import React, { useState } from "react";
import Hero from "../components/Hero";
import Collections from "../components/collections";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";

function HomeShop({ handleFlyToCart }) {
  const [searchTerm, setSearchTerm] = useState("");

  // Filter products based on search term
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="p-4">
        <img
          src="/images/JBL.webp"
          alt="JBL Shop Banner"
          className="w-full h-auto mb-6 rounded-lg shadow-md"
        />

        {/* Simple Search Input */}
        <div className="flex justify-center mb-4">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border rounded px-4 py-2 w-full max-w-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">All Products</h1>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                handleFlyToCart={handleFlyToCart}
              />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              No products found.
            </p>
          )}
        </div>
      </div>
    </>
  );
}

export default HomeShop;
