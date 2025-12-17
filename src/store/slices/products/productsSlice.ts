import { createSlice } from "@reduxjs/toolkit";
import { getProducts } from "./thunk";
import type { TProduct } from "@/types/product";
import type { TLoading } from "@/types/shared";

interface IProductsState {
  products: TProduct[];
  loading: TLoading;
  error: string | null;
}

const initialState: IProductsState = {
  products: [],
  loading: "idle",
  error: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => {
      state.loading = "pending";
    });
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.products = action.payload;
    });
    builder.addCase(getProducts.rejected, (state, action) => {
      state.loading = "failed";
      state.error = action.payload as string;
    });
  },
});

// export const {} = productsSlice.actions;
export default productsSlice.reducer;
