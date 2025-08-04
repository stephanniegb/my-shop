import { Cart, CartItem, Product } from "@/types";

const CART_STORAGE_KEY = "dessert-cart";

export const getCartFromStorage = (): Cart => {
  if (typeof window === "undefined") {
    return { items: [], total: 0 };
  }

  const stored = localStorage.getItem(CART_STORAGE_KEY);
  if (!stored) {
    return { items: [], total: 0 };
  }

  try {
    return JSON.parse(stored);
  } catch {
    return { items: [], total: 0 };
  }
};

export const saveCartToStorage = (cart: Cart): void => {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
};

export const addToCart = (product: Product, quantity: number = 1): Cart => {
  const cart = getCartFromStorage();
  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.name === product.name
  );

  if (existingItemIndex >= 0) {
    cart.items[existingItemIndex].quantity += quantity;
  } else {
    cart.items.push({ product, quantity });
  }

  cart.total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  saveCartToStorage(cart);
  return cart;
};

export const removeFromCart = (productName: string): Cart => {
  const cart = getCartFromStorage();
  cart.items = cart.items.filter((item) => item.product.name !== productName);
  cart.total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  saveCartToStorage(cart);
  return cart;
};

export const updateCartItemQuantity = (
  productName: string,
  quantity: number
): Cart => {
  const cart = getCartFromStorage();
  const itemIndex = cart.items.findIndex(
    (item) => item.product.name === productName
  );

  if (itemIndex >= 0) {
    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = quantity;
    }
  }

  cart.total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  saveCartToStorage(cart);
  return cart;
};

export const clearCart = (): Cart => {
  const emptyCart = { items: [], total: 0 };
  saveCartToStorage(emptyCart);
  return emptyCart;
};

export const getCartItemQuantity = (productName: string): number => {
  const cart = getCartFromStorage();
  const item = cart.items.find((item) => item.product.name === productName);
  return item ? item.quantity : 0;
};
