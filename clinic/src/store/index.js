import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./slices/authSlice";
import cartReducer from "./slices/cartSlice";
import wishlistReducer from "./slices/wishlistSlice";
import bookingReducer from "./slices/bookingSlice";
import treatmentReducer from "./slices/treatmentSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    booking: bookingReducer,
    treatments: treatmentReducer,
  },
});