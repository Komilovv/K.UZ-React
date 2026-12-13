import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { HomePageState } from "../../../lib/types/screen";
import type { Product } from "../../../lib/types/product";

const initialState: HomePageState = {
    popularProducts: [],
    newProducts: [],
};

const homePageSlice = createSlice({
    name: "homePage",
    initialState,
    reducers: {
        setPopularProducts: (state, action: PayloadAction<Product[]>) => {
            state.popularProducts = action.payload;
        },
        setNewProducts: (state, action: PayloadAction<Product[]>) => {
            state.newProducts = action.payload;
        },
    },
});

export const { setPopularProducts, setNewProducts } = homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;
