import { Battery, Bluetooth, Droplet } from "lucide-react";
import "../index.css";
import { NavLink } from "react-router-dom";
import Shop from "../pages/shop";
const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r  overflow-hidden py-24 text-center">
      {/* Decorative floating circles */}
      <div className="absolute top-0 left-0 w-72 h-72  rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-20 right-0 w-72 h-72  rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <h1 className="relative text-5xl md:text-6xl font-extrabold text-neutral-800 mb-6 animate-fadeInUp">
        Feel the <span className="text-orange-600">music</span> everywhere
      </h1>
      <p className="relative text-gray-700 text-lg md:text-xl mb-8 animate-fadeInUp animation-delay-500">
        High-quality sound, wireless freedom, and unbeatable style.
      </p>
      <NavLink
        to="/shop"
        className="relative inline-block bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold
        shadow-lg transform transition duration-500 hover:scale-105 hover:bg-orange-700"
      >
        Shop Now
      </NavLink>
      <div className="pt-10 relative flex flex-row flex-wrap items-center justify-center gap-10 text-gray-700">
        <div className="flex flex-col items-center">
          <Battery className="w-10 h-10 text-teal-700 mb-2 animate-bounceIcon" />
          <span className="text-2xl font-bold">12h+</span>
        </div>
        <div className="flex flex-col items-center">
          <Bluetooth
            className="w-10 h-10 text-blue-600 mb-2 animate-bounceIcon"
            style={{ animationDelay: "0.3s" }}
          />
          <span className="text-2xl font-bold">Bluetooth 5.0</span>
        </div>
        <div className="flex flex-col items-center">
          <Droplet
            className="w-10 h-10 text-slate-400 mb-2 animate-bounceIcon"
            style={{ animationDelay: "0.6s" }}
          />
          <span className="text-2xl font-bold">IPX7</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
