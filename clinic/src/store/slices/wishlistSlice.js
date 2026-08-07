import { createSlice } from "@reduxjs/toolkit";

const getStoredWishlist = () => {
  if (typeof window === "undefined") {
    return [];
  }

  const wishlist = localStorage.getItem(
    "wishlistItems"
  );

  return wishlist ? JSON.parse(wishlist) : [];
};

const saveWishlist = (wishlistItems) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      "wishlistItems",
      JSON.stringify(wishlistItems)
    );
  }
};

const initialState = {
  wishlistItems: getStoredWishlist(),
};

const wishlistSlice = createSlice({
  name: "wishlist",

  initialState,

  reducers: {
    addToWishlist: (state, action) => {
      const exists = state.wishlistItems.find(
        (item) => item.id === action.payload.id
      );

      if (!exists) {
        state.wishlistItems.push(action.payload);

        saveWishlist(state.wishlistItems);
      }
    },

    removeFromWishlist: (state, action) => {
      state.wishlistItems =
        state.wishlistItems.filter(
          (item) => item.id !== action.payload
        );

      saveWishlist(state.wishlistItems);
    },

    clearWishlist: (state) => {
      state.wishlistItems = [];

      saveWishlist(state.wishlistItems);
    },
  },
});

export const {
  addToWishlist,
  removeFromWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;