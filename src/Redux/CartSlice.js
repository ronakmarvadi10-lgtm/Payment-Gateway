import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: JSON.parse(localStorage.getItem("cart")) || [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {

      const item = state.cartItems.find(
        (product) =>
          product.id === action.payload.id &&
          product.selectedSize === action.payload.selectedSize
      );

      if (item) {
        item.quantity += action.payload.quantity || 1;
      } else {
        state.cartItems.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
          selectedSize:
            action.payload.selectedSize ||
            action.payload.size[0],
        });
      }

      localStorage.setItem(
        "cart",
        JSON.stringify(state.cartItems)
      );
    },

    increment: (state, action) => {

      const item = state.cartItems.find(
        (product) =>
          product.id === action.payload.id &&
          product.selectedSize === action.payload.selectedSize
      );

      if (item) {
        item.quantity += 1;
      }

      localStorage.setItem(
        "cart",
        JSON.stringify(state.cartItems)
      );
    },

    decrement: (state, action) => {

      const item = state.cartItems.find(
        (product) =>
          product.id === action.payload.id &&
          product.selectedSize === action.payload.selectedSize
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }

      localStorage.setItem(
        "cart",
        JSON.stringify(state.cartItems)
      );
    },

    removeItem: (state, action) => {

      state.cartItems = state.cartItems.filter(
        (product) =>
          !(
            product.id === action.payload.id &&
            product.selectedSize === action.payload.selectedSize
          )
      );

      localStorage.setItem(
        "cart",
        JSON.stringify(state.cartItems)
      );
    },

    clearCart: (state) => {

      state.cartItems = [];

      localStorage.removeItem("cart");
    },
  },
});

export const {
  addToCart,
  increment,
  decrement,
  removeItem, 
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;