// src/redux/slices/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  totalQuantity: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existing = state.items.find(i => i.id === item.id);
      if (existing) {
        existing.quantity += item.quantity || 1;
      } else {
        state.items.push({ ...item, quantity: item.quantity || 1 });
      }
      state.totalQuantity++;
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
    },
    increaseQuantity: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload);
      if (existing) {
        existing.quantity += 1;
        state.totalQuantity++;
      }
    },
    decreaseQuantity: (state, action) => {
      const existing = state.items.find(i => i.id === action.payload);
      if (existing) {
        if (existing.quantity > 1) {
          existing.quantity -= 1;
          state.totalQuantity--;
        } else {
          // remove if quantity is 1 and user decreases
          state.items = state.items.filter(i => i.id !== action.payload);
          state.totalQuantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
        }
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
