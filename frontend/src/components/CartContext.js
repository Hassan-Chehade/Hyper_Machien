import React, { createContext, useContext, useState, useEffect } from "react";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

const readCart = (key) => JSON.parse((key && localStorage.getItem(key)) || "[]");

export const CartProvider = ({ children }) => {
  const { user } = useAuth(); // Get current user
  const key = user ? `cart_${user.username}` : null; // one cart per user
  const [cart, setStored] = useState(() => readCart(key));

  useEffect(() => {
    setStored(readCart(key));
  }, [key]);

  // Save on every change made by the user
  const setCart = (change) =>
    setStored((prev) => {
      const next = change(prev);
      if (key) localStorage.setItem(key, JSON.stringify(next));
      return next;
    });

  const addToCart = (product) => {
    setCart((prev) => {
      const existingProduct = prev.find((p) => p.id === product.id);
      if (existingProduct) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((p) => p.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === productId ? { ...p, quantity: quantity } : p
      )
    );
  };

  const clearCart = () => setCart(() => []);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);