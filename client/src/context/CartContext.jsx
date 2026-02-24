import { createContext, useMemo, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  const addItem = (item) => {
    const existing = items.find((entry) => entry.id === item.id);

    if (existing) {
      setItems(
        items.map((entry) =>
          entry.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        )
      );
      return;
    }

    setItems([...items, { ...item, quantity: 1 }]);
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      setItems(items.filter((entry) => entry.id !== id));
      return;
    }

    setItems(
      items.map((entry) =>
        entry.id === id ? { ...entry, quantity } : entry
      )
    );
  };

  const clearCart = () => setItems([]);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider value={{ items, total, addItem, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};