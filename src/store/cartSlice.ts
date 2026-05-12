import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/product.type";

export type CartItem = {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
};

const CART_STORAGE_KEY = "cartItems";

const getCartItems = (): CartItem[] => {
  const cartItems = localStorage.getItem(CART_STORAGE_KEY);

  return cartItems ? JSON.parse(cartItems) : [];
};

const initialState: CartState = {
  items: getCartItems(),
};

const saveCart = (items: CartItem[]) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          id: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: 1,
        });
      }

      saveCart(state.items);
    },
    incrementCartItem: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const cartItem = state.items.find((item) => item.id === id);

      if (cartItem) {
        cartItem.quantity += 1;
        saveCart(state.items);
      }
    },
    decreaseCartItem: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const cartItem = state.items.find((item) => item.id === id);

      if (!cartItem) return;

      if (cartItem.quantity > 1) {
        cartItem.quantity -= 1;
      } else {
        state.items = state.items.filter((item) => item.id !== id);
      }

      saveCart(state.items);
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const id = action.payload;

      state.items = state.items.filter((item) => item.id !== id);
      saveCart(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveCart(state.items);
    },
  },
});

export const {
  addToCart,
  incrementCartItem,
  decreaseCartItem,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
