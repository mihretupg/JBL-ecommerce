import React from "react";
import { brands } from "../data/brands";

export default function Brands({ onSelectCollection }) {
  return (
    <div className="flex justify-center overflow-x-auto">
      {brands.map((brand) => (
        <div
          key={brand.id}
          className="flex-shrink-0 w-32 h-32 cursor-pointer rounded-lg overflow-hidden group"
          onClick={() => onSelectCollection(brand.name)}
        >
          <img
            src={brand.image}
            alt={brand.name}
            className="  object-cover transform group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      ))}
    </div>
  );
}
