import { Route, Routes, useLocation } from "react-router";
import Products from "./Products";
import ChosenProduct from "./ChosenProduct";
import "../../../css/home.css";

export default function ProductsPage() {
    const { pathname } = useLocation();

    return (
        <main className="products-page">
            <Routes>
                <Route index element={<Products />} />
                {/* key resets the quantity when another product is opened */}
                <Route path=":productId" element={<ChosenProduct key={pathname} />} />
            </Routes>
        </main>
    );
}
