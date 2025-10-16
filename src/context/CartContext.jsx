import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({});

  const addToCart = (flavor) => {
    setCart((prev) => ({
      ...prev,
      [flavor.name]: {
        ...flavor,
        qty: (prev[flavor.name]?.qty || 0) + 1,
      },
    }));
  };

  const removeFromCart = (flavor) => {
    setCart((prev) => {
      if (!prev[flavor.name]) return prev;
      const newCart = { ...prev };
      if (newCart[flavor.name].qty === 1) {
        delete newCart[flavor.name];
      } else {
        newCart[flavor.name].qty -= 1;
      }
      return newCart;
    });
  };


  const clearCart = () => setCart({});

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
