import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const GlobalContext = createContext(null);

export function GlobalProvider({ children }) {
  const [bookings, setBookings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('blisstrip_bookings')) || [];
    } catch {
      return [];
    }
  });

  const [recentSearches, setRecentSearches] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('blisstrip_searches')) || [];
    } catch {
      return [];
    }
  });

  const [cartItems, setCartItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('blisstrip_cart')) || [];
    } catch {
      return [];
    }
  });

  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    localStorage.setItem('blisstrip_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('blisstrip_searches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  useEffect(() => {
    localStorage.setItem('blisstrip_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addBooking = (item) => {
    setBookings((prev) => [...prev, { ...item, bookingId: Date.now() }]);
  };

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((cartItem) => cartItem.cartKey === item.cartKey);

      if (existingIndex >= 0) {
        return prev.map((cartItem, index) =>
          index === existingIndex
            ? {
                ...cartItem,
                quantity: cartItem.quantity + (item.quantity || 1),
              }
            : cartItem,
        );
      }

      return [
        ...prev,
        {
          ...item,
          cartItemId: item.cartItemId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          quantity: item.quantity || 1,
        },
      ];
    });
  };

  const removeFromCart = (cartItemId) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const updateCartQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? {
              ...item,
              quantity,
            }
          : item,
      ),
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const placeBooking = (checkoutDetails) => {
    const booking = {
      ...checkoutDetails,
      bookingId: `BST${Date.now()}`,
      createdAt: new Date().toISOString(),
      items: cartItems,
    };

    setBookings((prev) => [booking, ...prev]);
    clearCart();
    return booking;
  };

  const addSearch = (searchData) => {
    setRecentSearches((prev) => {
      const updated = [searchData, ...prev.filter(s => s.id !== searchData.id)].slice(0, 5);
      return updated;
    });
  };

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
    [cartItems],
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0),
    [cartItems],
  );

  return (
    <GlobalContext.Provider
      value={{
        bookings,
        addBooking,
        cartItems,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartTotal,
        placeBooking,
        recentSearches,
        addSearch,
        selectedItem,
        setSelectedItem,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobal() {
  return useContext(GlobalContext);
}
