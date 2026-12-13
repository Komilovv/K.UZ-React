import { createSelector } from "@reduxjs/toolkit";
import type { AppRootState } from "../../../lib/types/screen";

const selectProductsPage = (state: AppRootState) => state.productsPage;

export const retrieveProducts = createSelector(
    selectProductsPage,
    (productsPage) => productsPage.products
);

export const retrieveChosenProduct = createSelector(
    selectProductsPage,
    (productsPage) => productsPage.chosenProduct
);
