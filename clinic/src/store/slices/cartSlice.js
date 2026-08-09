import { createSlice } from "@reduxjs/toolkit";

const getStoredCart = () => {
  if (typeof window === "undefined") {
    return [];
  }

  const cart = localStorage.getItem("cartItems");

  return cart ? JSON.parse(cart) : [];
};

const saveCart = (cartItems) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      "cartItems",
      JSON.stringify(cartItems)
    );
  }
};

const initialState = {
  cartItems: getStoredCart(),
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const existingItem = state.cartItems.find(
        (cartItem) => cartItem.id === item.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.cartItems.push({
          ...item,
          quantity: 1,
        });
      }

      saveCart(state.cartItems);
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (item) => item.id !== action.payload
      );

      saveCart(state.cartItems);
    },

    increaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (cartItem) => cartItem.id === action.payload
      );

      if (item) {
        item.quantity += 1;
      }

      saveCart(state.cartItems);
    },

    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find(
        (cartItem) => cartItem.id === action.payload
      );

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.cartItems = state.cartItems.filter(
            (cartItem) =>
              cartItem.id !== action.payload
          );
        }
      }

      saveCart(state.cartItems);
    },

    clearCart: (state) => {
      state.cartItems = [];

      saveCart(state.cartItems);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;