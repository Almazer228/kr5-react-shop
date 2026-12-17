import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'kr5-cart';
const LEGACY_STORAGE_KEY = 'kr4-cart';

function readCartFromStorage() {
  try {
    const currentSaved = localStorage.getItem(STORAGE_KEY);
    const savedText = currentSaved ?? localStorage.getItem(LEGACY_STORAGE_KEY) ?? '[]';
    const saved = JSON.parse(savedText);
    if (!Array.isArray(saved)) return [];

    return saved.filter((item) =>
      item && typeof item.productId === 'string' &&
      ['airpods', 'macbook', 'gpu'].includes(item.productId) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
  } catch (error) {
    console.warn('Не удалось прочитать корзину:', error);
    return [];
  }
}

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(readCartFromStorage);

  // При каждом изменении состояния записываем актуальную корзину в браузер.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.warn('Не удалось сохранить корзину:', error);
    }
  }, [cartItems]);

  function addToCart(product) {
    if (!product?.id || !product.isAvailable) return;

    setCartItems((current) => {
      const existing = current.find((item) => item.productId === String(product.id));
      if (existing) {
        return current.map((item) =>
          item.productId === String(product.id)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { productId: String(product.id), quantity: 1 }];
    });
  }

  function updateQuantity(productId, quantity) {
    setCartItems((current) => {
      if (quantity <= 0) return current.filter((item) => item.productId !== String(productId));
      return current.map((item) =>
        item.productId === String(productId) ? { ...item, quantity } : item
      );
    });
  }

  function removeFromCart(productId) {
    setCartItems((current) => current.filter((item) => item.productId !== String(productId)));
  }

  function clearCart() {
    setCartItems([]);
  }

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = useMemo(() => ({
    cartItems,
    totalCount,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  }), [cartItems, totalCount]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart должен использоваться внутри CartProvider.');
  return context;
}
