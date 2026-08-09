import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  treatments: [],
  loading: false,
  error: null,
};

const treatmentSlice = createSlice({
  name: "treatments",

  initialState,

  reducers: {
    setTreatments: (state, action) => {
      state.treatments = action.payload;
    },

    addTreatment: (state, action) => {
      state.treatments.unshift(action.payload);
    },

    updateTreatment: (state, action) => {
      state.treatments =
        state.treatments.map((item) =>
          item.id === action.payload.id
            ? action.payload
            : item
        );
    },

    deleteTreatment: (state, action) => {
      state.treatments =
        state.treatments.filter(
          (item) => item.id !== action.payload
        );
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const {
  setTreatments,
  addTreatment,
  updateTreatment,
  deleteTreatment,
  setLoading,
  setError,
} = treatmentSlice.actions;

export default treatmentSlice.reducer;