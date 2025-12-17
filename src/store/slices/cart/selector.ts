import type { RootState } from "@/store/store";
import { createSelector } from "@reduxjs/toolkit";

export const getCartTotalQuantity = createSelector(
  (state: RootState) => state.cart.items,
  (items) => {
    const totalQuantity = Object.values(items).reduce(
      (acc, cur) => acc + cur,
      0
    );
    return totalQuantity;
  }
);
