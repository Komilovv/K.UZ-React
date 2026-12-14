import { Route, Routes, useLocation } from "react-router";
import Products from "./Products";
import ChosenProduct from "./ChosenProduct";
import "../../../css/home.css";

import type { CartItem } from "../../../lib/types/search";

export default function ProductsPage({ onAdd }: { onAdd: (item: CartItem) => void }) {
    const { pathname } = useLocation();

    return (
        <main className="products-page">
            <Routes>
                <Route index element={<Products onAdd={onAdd} />} />
                {/* key resets the quantity when another product is opened */}
                <Route path=":productId" element={<ChosenProduct key={pathname} onAdd={onAdd} />} />
            </Routes>
        </main>
    );
}
