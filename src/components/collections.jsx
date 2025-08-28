import React from "react";
import { collectionLists } from "../data/collectionLists";

export default function Collections({ onSelectCollection }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
      {collectionLists.map((col) => (
        <div
          key={col.id}
          className="cursor-pointer group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
          onClick={() => onSelectCollection(col.name)}
        >
          {/* Image wrapper */}
          <div className="overflow-hidden">
            <img
              src={col.image}
              alt={col.name}
              className="h-40 w-full object-cover transform group-hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Text section */}
          <div className="bg-white p-4 text-gray-700 font-bold text-xl text-center group-hover:text-orange-600 transition-colors">
            {col.name}
          </div>
        </div>
      ))}
    </div>
  );
}
