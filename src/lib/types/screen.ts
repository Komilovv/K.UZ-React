import type { Product } from "./product";

/** REACT APP STATE **/
export interface AppRootState {
    homePage: HomePageState;
}

/** HOMEPAGE **/
export interface HomePageState {
    popularProducts: Product[];
    newProducts: Product[];
}
