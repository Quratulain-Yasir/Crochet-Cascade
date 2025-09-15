import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "../../components/state/UserCartStore";
import CartItem from "./CartItem";
import { useNavigate } from "react-router-dom";

export default function CartDrawer({ isOpen, onClose }) {
  const { items } = useCartStore();
  const navigate = useNavigate();

  const handleCheckout = () => {
    onClose();
    navigate("/checkout"); // go to checkout page
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background overlay */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sliding drawer */}
          <motion.div
            className="fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-50 p-4 flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
          >
            <h2 className="text-xl font-semibold mb-4">Your Cart</h2>

            <div className="flex-1 overflow-y-auto space-y-4">
              {items.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
              ) : (
                items.map((item) => <CartItem key={item.id} item={item} />)
              )}
            </div>

            <button
              className="mt-4 w-full bg-[#F7C8D0] text-[#FDFBF7] py-2 rounded-xl  shadow-md hover:shadow-[#f4b5bf]   hover:scale-105 transition-all ease-in-out duration-300"
              onClick={handleCheckout}
            >
              Go to Checkout
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
