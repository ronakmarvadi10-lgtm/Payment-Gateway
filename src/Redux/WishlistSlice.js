import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  wishlistItems: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,

  reducers: {
    addWishlist: (state, action) => {

      const item = state.wishlistItems.find(
        (product) => product.id === action.payload.id
      );

      if (!item) {
        state.wishlistItems.push(action.payload);
      }

    },

    removeWishlist: (state, action) => {

      state.wishlistItems =
        state.wishlistItems.filter(
          (product) => product.id !== action.payload
        );

    },

  },
});

export const {
  addWishlist,
  removeWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer;