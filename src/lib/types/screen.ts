import type { Product } from "./product";

/** REACT APP STATE **/
export interface AppRootState {
    homePage: HomePageState;
    productsPage: ProductsPageState;
}

/** HOMEPAGE **/
export interface HomePageState {
    popularProducts: Product[];
    newProducts: Product[];
}

/** PRODUCTS PAGE **/
export interface ProductsPageState {
    products: Product[];
    chosenProduct: Product | null;
}
