import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Delete, Trash, X } from "lucide-react";

const CartSidebar = ({
  isOpen,
  cart,
  removeFromCart,
  adjustQuantity,
  onClose,
}) => {
  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: isOpen ? 0 : "100%" }}
      transition={{ type: "tween", duration: 0.3 }}
      className="fixed top-0 right-0 h-full bg-white shadow-lg w-full sm:w-80 z-50 flex flex-col"
    >
      <div className="flex flex-col h-full p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Your Cart</h2>
          <button
            onClick={onClose}
            className="text-orange-600 hover:text-orange-500 text-2xl font-bold"
          >
            <X className="   inline-block w-8 h-8 ml-1" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence>
            {cart.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-gray-500"
              >
                Your cart is empty.
              </motion.p>
            ) : (
              cart.map((item) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.3 }}
                  className="flex justify-between items-center mb-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-gray-600">${item.price}</span>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() =>
                            adjustQuantity(item.id, item.quantity - 1)
                          }
                          className="px-2 py-0.5 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() =>
                            adjustQuantity(item.id, item.quantity + 1)
                          }
                          className="px-2 py-0.5 bg-gray-200 rounded hover:bg-gray-300"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    className="text-orange-500 hover:underline"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash className="  inline-block w-6 h-6 ml-1" />
                  </button>
                </motion.li>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Total Price + Checkout */}
        {cart.length > 0 && (
          <>
            <p className="font-semibold mt-4">
              Total: $
              {cart.reduce(
                (total, item) => total + item.price * item.quantity,
                0
              )}
            </p>
            <button
              onClick={() => alert("Proceeding to checkout...")}
              className="mt-4 w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-500 transition-colors duration-200"
            >
              Checkout
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default CartSidebar;
