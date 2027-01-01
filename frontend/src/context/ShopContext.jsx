import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api";

const ShopContext = createContext(null);
export const useShop = () => useContext(ShopContext);

export function ShopProvider({ children }) {
  const [user, setUser] = useState(() => localStorage.getItem("username") || "");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);
  useEffect(() => localStorage.setItem("cart", JSON.stringify(cart)), [cart]);

  const login = async (username, password) => {
    const { data } = await api.post("/auth/token/", { username, password });
    localStorage.setItem("access", data.access);
    localStorage.setItem("refresh", data.refresh);
    localStorage.setItem("username", username);
    setUser(username);
  };
  const register = async (username, email, password) => {
    await api.post("/auth/register/", { username, email, password });
    await login(username, password);
  };
  const logout = () => {
    ["access", "refresh", "username"].forEach((key) => localStorage.removeItem(key));
    setUser("");
  };
  const addToCart = (product) => setCart((old) => {
    const found = old.find((item) => item.id === product.id);
    return found ? old.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      : [...old, { ...product, quantity: 1 }];
  });
  const updateQuantity = (id, quantity) => setCart((old) => old.map((item) =>
    item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item));
  const removeFromCart = (id) => setCart((old) => old.filter((item) => item.id !== id));
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
  const value = useMemo(() => ({
    user, cart, theme, setTheme, login, register, logout, addToCart,
    updateQuantity, removeFromCart, clearCart, cartCount, cartTotal
  }), [user, cart, theme, cartCount, cartTotal]);
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}
