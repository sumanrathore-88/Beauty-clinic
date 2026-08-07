import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  bookingItems: [],
};

const bookingSlice = createSlice({
  name: "booking",

  initialState,

  reducers: {
    addBooking: (state, action) => {
      state.bookingItems.push(action.payload);
    },

    removeBooking: (state, action) => {
      state.bookingItems =
        state.bookingItems.filter(
          (item) => item.id !== action.payload
        );
    },

    clearBooking: (state) => {
      state.bookingItems = [];
    },
  },
});

export const {
  addBooking,
  removeBooking,
  clearBooking,
} = bookingSlice.actions;

export default bookingSlice.reducer;