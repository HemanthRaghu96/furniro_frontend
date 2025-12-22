import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartList: [],
  },
  reducers: {
    addCart: (state, action) => {
      const exists = state.cartList.find(
        (item) => item._id === action.payload._id
      );

      if (!exists) {
        state.cartList.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
        });
      }
    },

    addQuantity: (state, action) => {
      const item = state.cartList.find(
        (item) => item._id === action.payload
      );
      if (item) {
        item.quantity += 1;
      }
    },

    subQuantity: (state, action) => {
      const item = state.cartList.find(
        (item) => item._id === action.payload
      );
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    removeCart: (state, action) => {
      state.cartList = state.cartList.filter(
        (item) => item._id !== action.payload
      );
    },
  },
});

export const { addCart, addQuantity, subQuantity, removeCart } =
  cartSlice.actions;
export default cartSlice.reducer;
