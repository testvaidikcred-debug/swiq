import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartShop, setCartShop] = useState(null);

  const addToCart = (item, shop) => {
    if (cartShop && cartShop._id !== shop._id) {
      // Different shop - clear cart first
      setCartItems([{ ...item, quantity: 1 }]);
      setCartShop(shop);
      return;
    }
    setCartShop(shop);
    setCartItems(prev => {
      const existing = prev.find(i => i._id === item._id);
      if (existing) {
        return prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems(prev => {
      const existing = prev.find(i => i._id === itemId);
      if (existing && existing.quantity > 1) {
        return prev.map(i => i._id === itemId ? { ...i, quantity: i.quantity - 1 } : i);
      }
      return prev.filter(i => i._id !== itemId);
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setCartShop(null);
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, cartShop, cartTotal, cartCount, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
