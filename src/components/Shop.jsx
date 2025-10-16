import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useCart } from "../context/CartContext.jsx";
import tropical from "../assets/tropical.webp";
import strawberry from "../assets/strawberry.webp";
import ginger from "../assets/ginger.webp";
import lemon from "../assets/lemon.webp";
import peach from "../assets/peach.webp";
import cherry from "../assets/cherry.webp";
import watermelon from "../assets/watermelon.webp";
import orange from "../assets/orange.webp";

function Shop() {
  const { cart, addToCart, removeFromCart } = useCart();

  const flavors = [
    { name: "Tropical", image: tropical, bg: "#bfe0dbff", price: 299 },
    { name: "Strawberry", image: strawberry, bg: "#e7a5a5ff", price: 349 },
    { name: "Ginger", image: ginger, bg: "#FFE6B3", price: 249 },
    { name: "Lemon", image: lemon, bg: "#8ce08cff", price: 269 },
    { name: "Peach", image: peach, bg: "#FFD1B3", price: 399 },
    { name: "Cherry", image: cherry, bg: "#f8b6acff", price: 459 },
    { name: "Watermelon", image: watermelon, bg: "#E0FFD6", price: 289 },
    { name: "Orange", image: orange, bg: "#f9dfb8ff", price: 499 },
  ];

  return (
    <>
      <div className="min-h-screen bg-amber-50 select-none">
        <Navbar />

      
        <div className="overflow-hidden bg-amber-50 py-10 relative">
          <motion.div
            className="flex whitespace-nowrap text-[27vw] uppercase font-bold"
            animate={{ x: ["0%", "-2000%"] }}
            transition={{ repeat: Infinity, duration: 80, ease: "linear" }}
          >
            <span className="mr-10 text-rose-300">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-fuchsia-950">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-rose-300">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-fuchsia-950">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-rose-300">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-fuchsia-950">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-rose-300">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-fuchsia-950">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-rose-300">EXPLORE OUR DRINKS</span>
            <span className="mr-10 text-fuchsia-950">EXPLORE OUR DRINKS</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 p-10 bg-amber-50">
          {flavors.map((flavor, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-between rounded-xl p-6 w-[300px] h-[400px] shadow-lg mx-auto"
              style={{ backgroundColor: flavor.bg }}
            >
              <img
                src={flavor.image}
                alt={flavor.name}
                className="w-full h-[200px] object-contain"
              />

              <div className="text-center mt-3">
                <h3 className="text-xl font-bold">{flavor.name}</h3>
                <p className="font-semibold text-lg text-gray-700">
                  ₹{flavor.price}
                </p>
              </div>

          
              {cart[flavor.name] ? (
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => removeFromCart(flavor)}
                    className="bg-slate-600 px-3 py-1 rounded-lg text-white font-bold"
                  >
                    -
                  </button>
                  <span className="font-bold text-lg">
                    {cart[flavor.name].qty}
                  </span>
                  <button
                    onClick={() => addToCart(flavor)}
                    className="bg-slate-600 px-3 py-1 rounded-lg text-white font-bold"
                  >
                    +
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => addToCart(flavor)}
                  className="bg-stone-600 rounded-lg text-amber-50 px-4 py-2 mt-3"
                >
                  Add to cart
                </button>
              )}
            </div>
          ))}
        </div>
        <Footer />
      </div>
      
    </>
  );
}

export default Shop;
