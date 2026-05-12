import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "../types/product.type";
import { saveProducts } from "../utils/productStorage";

type ProductsState = {
  items: Product[];
  loading: boolean;
  error: string;
};

const initialState: ProductsState = {
  items: [],
  loading: false,
  error: "",
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.items = action.payload;
      saveProducts(state.items);
    },
    setProductsLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setProductsError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    addProductToList: (state, action: PayloadAction<Product>) => {
      state.items.unshift(action.payload);
      saveProducts(state.items);
    },
  },
});

export const {
  addProductToList,
  setProducts,
  setProductsError,
  setProductsLoading,
} = productsSlice.actions;

export default productsSlice.reducer;
