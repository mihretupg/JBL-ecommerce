import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SearchIcon, ShoppingBag, UserIcon } from "lucide-react";
import { NavLink } from "react-router-dom";
const Navbar = ({ cartCount, onCartClick, cartButtonRef }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [animateBadge, setAnimateBadge] = useState(false);

  // Trigger animation when cartCount changes
  useEffect(() => {
    if (cartCount > 0) {
      setAnimateBadge(true);
      const timer = setTimeout(() => setAnimateBadge(false), 300);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  return (
    <nav className="bg-white  sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <NavLink to="/">
          <img src="/images/JBL-logo.svg" alt="JBL Logo" className="h-20" />
        </NavLink>
        <div className="hidden md:flex space-x-6">
          <NavLink
            to="/personalize"
            className="text-gray-900 hover:text-orange-600"
          >
            Personalize
          </NavLink>
          <NavLink
            to="/portable"
            className="text-gray-900 hover:text-orange-600"
          >
            Portable Speakers
          </NavLink>
          <NavLink
            to="/homeaudio"
            className="text-gray-900 hover:text-orange-600"
          >
            Home Audio
          </NavLink>
          <NavLink
            to="/headphones"
            className="text-gray-900 hover:text-orange-600"
          >
            Headphones
          </NavLink>
          <NavLink
            to="/earbuds"
            className="text-gray-900 hover:text-orange-600"
          >
            Earbuds
          </NavLink>
          <NavLink to="/gaming" className="text-gray-900 hover:text-orange-600">
            Gaming
          </NavLink>
          <NavLink
            to="/carandmarine"
            className="text-gray-900 hover:text-orange-600"
          >
            Car and Marine
          </NavLink>
          <NavLink
            to="/proaudio"
            className="text-gray-900 hover:text-orange-600"
          >
            Pro Audio
          </NavLink>
        </div>
        <div className="flex items-center space-x-4">
          <SearchIcon className="text-neutral-800 mr-4 hover:text-orange-600"></SearchIcon>
          <UserIcon className="text-neutral-800 ml-2 mr-4 hover:text-orange-600"></UserIcon>

          <button
            ref={cartButtonRef}
            onClick={onCartClick}
            className="relative text-white px-4 py-2 rounded transform transition-transform duration-300 ease-in-out hover:scale-105 flex items-center"
          >
            <ShoppingBag className="text-neutral-800 hover:text-orange-600 "></ShoppingBag>

            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0 }}
                  animate={{ scale: animateBadge ? [1, 1.5, 1] : 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-2 -right-2 bg-orange-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white px-6 pb-4">
          <ul className="space-y-2">
            <li>
              <NavLink
                to="/personalize"
                className="text-gray-900 hover:text-orange-600"
              >
                Personalize
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/portable"
                className="text-gray-900 hover:text-orange-600"
              >
                Portable Speakers
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/homeaudio"
                className="text-gray-900 hover:text-orange-600"
              >
                Home Audio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/headphones"
                className="text-gray-900 hover:text-orange-600"
              >
                Headphones
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/earbuds"
                className="text-gray-900 hover:text-orange-600"
              >
                Earbuds
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/gaming"
                className="text-gray-900 hover:text-orange-600"
              >
                Gaming
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/carandmarine"
                className="text-gray-900 hover:text-orange-600"
              >
                Car and Marine
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/proaudio"
                className="text-gray-900 hover:text-orange-600"
              >
                Pro Audio
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
