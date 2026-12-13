import { Route, Routes, useLocation } from "react-router";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";

function App() {
    const location = useLocation();
    // Temporary values until login and basket are ready
    const headerProps = { cartCount: 0, isLoggedIn: false };

    return (
        <>
            {location.pathname === "/" ? (
                <HomeNavbar {...headerProps} />
            ) : (
                <OtherNavbar {...headerProps} />
            )}
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products/*" element={<ProductsPage />} />
                <Route path="/orders" element={<div />} />
                <Route path="/member-page" element={<div />} />
                <Route path="/help" element={<div />} />
            </Routes>
            <Footer />
        </>
    );
}

export default App;
