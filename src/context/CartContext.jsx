import { createContext, useContext, useReducer, useState } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.key === action.payload.key);
      if (existing) {
        return state.map((i) =>
          i.key === action.payload.key ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter((i) => i.key !== action.payload.key);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
};

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (product, size) => {
    const unitPrice = +(product.price * (size.multiplier || 1)).toFixed(2);
    dispatch({
      type: 'ADD',
      payload: {
        key: `${product.id}-${size.label}`,
        id: product.id,
        name: product.name,
        size: size.label,
        price: unitPrice,
      },
    });
    setIsOpen(true);
  };

  const removeItem = (key) => dispatch({ type: 'REMOVE', payload: { key } });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountedTotal = +(subtotal * 0.3).toFixed(2);
  const savings = +(subtotal - discountedTotal).toFixed(2);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        addItem,
        removeItem,
        clearCart,
        subtotal,
        discountedTotal,
        savings,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);