import React from "react";
import { Facebook, Twitter, Instagram } from "lucide-react"; // or Heroicons

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <img src="/images/JBL_logo.png" alt="YourBrand" className="h-12" />
          <p className="text-gray-400 py-4">
            High-quality audio products for home, car, and professional use.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h1 className="font-semibold text-orange-500 mb-4">Shop</h1>
          <ul className="space-y-2">
            <li>
              <a href="#personalize" className="hover:text-orange-600">
                Personalize
              </a>
            </li>
            <li>
              <a href="#portable" className="hover:text-orange-600">
                Portable Speakers
              </a>
            </li>
            <li>
              <a href="#homeaudio" className="hover:text-orange-600">
                Home Audio
              </a>
            </li>
            <li>
              <a href="#headphones" className="hover:text-orange-600">
                Headphones
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="font-semibold text-orange-500 mb-4">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-orange-600">
              <Facebook size={24} />
            </a>
            <a href="#" className="hover:text-orange-600">
              <Twitter size={24} />
            </a>
            <a href="#" className="hover:text-orange-600">
              <Instagram size={24} />
            </a>
          </div>
        </div>

        {/* Newsletter / Contact */}
        <div>
          <h2 className="font-semibold text-orange-500 mb-4">Subscribe</h2>
          <p className="text-gray-400 mb-2">
            Get updates on new products and offers.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-l-lg focus:outline-none text-gray-900 flex-1"
            />
            <button className="bg-orange-600 px-4 py-2 rounded-r-lg hover:bg-orange-500 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="mt-12 border-t border-gray-800 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Harman International Industries,
        Incorporated. All rights reserved.
      </div>
    </footer>
  );
}
