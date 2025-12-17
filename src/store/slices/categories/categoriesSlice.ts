import { createSlice } from "@reduxjs/toolkit";
import { getCategories } from "./thunk";
import type { TLoading } from "@/types/shared";
import type { TCategory } from "@/types/category";

interface ICategoriesState {
  categories: TCategory[];
  loading: TLoading;
  error: string | null;
}

const initialState: ICategoriesState = {
  categories: [],
  loading: "idle",
  error: null,
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getCategories.pending, (state) => {
      state.loading = "pending";
    });
    builder.addCase(getCategories.fulfilled, (state, action) => {
      state.loading = "succeeded";
      state.categories = action.payload;
    });
    builder.addCase(getCategories.rejected, (state, action) => {
      state.loading = "failed";
      state.error = action.payload as string;
    });
  },
});

// export const {} = categoriesSlice.actions;
export default categoriesSlice.reducer;
