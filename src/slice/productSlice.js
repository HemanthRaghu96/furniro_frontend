import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/api";
export const fetchProduct = createAsyncThunk(
  "products/fetchProduct",
  async () => {
    const response = await fetch(`${api}/product`);
    return await response.json();
  }
);
const productSlice = createSlice({
  name: "products",
  initialState: {
    productList: [],
    status: "idle",
    error: null,
  },
  reducer: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.status = "sucess";
        state.productList = action.payload.data;
      })
      .addCase(fetchProduct.rejected, (state, action) => {
        (state.status = "error"), (state.error = action.error.message);
      });
  },
});
export default productSlice.reducer;
