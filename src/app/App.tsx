import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router";
import HomeNavbar from "./components/headers/HomeNavbar";
import OtherNavbar from "./components/headers/OtherNavbar";
import Footer from "./components/footer";
import AuthenticationModal from "./components/auth";
import AiAssistant from "./components/aiAssistant";
import MemberService from "./services/MemberService";
import { useGlobals } from "./hooks/useGlobals";
import useBasket from "./hooks/useBasket";
import { sweetErrorHandling } from "../lib/sweetAlert";
import HomePage from "./screens/homePage";
import ProductsPage from "./screens/productsPage";
import OrdersPage from "./screens/ordersPage";
import UserPage from "./screens/userPage";
import HelpPage from "./screens/helpPage";

function App() {
    const location = useLocation();
    const { setAuthMember } = useGlobals();
    const basket = useBasket();
    const [signupOpen, setSignupOpen] = useState(false);
    const [loginOpen, setLoginOpen] = useState(false);

    // A new page starts from the top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const handleLogoutRequest = async () => {
        try {
            await new MemberService().logout();
            setAuthMember(null);
        } catch (err) {
            sweetErrorHandling(err);
        }
    };

    const headerProps = { ...basket, setSignupOpen, setLoginOpen, handleLogoutRequest };

    return (
        <>
            {location.pathname === "/" ? (
                <HomeNavbar {...headerProps} />
            ) : (
                <OtherNavbar {...headerProps} />
            )}
            <Routes>
                <Route path="/" element={<HomePage onAdd={basket.onAdd} />} />
                <Route path="/products/*" element={<ProductsPage onAdd={basket.onAdd} />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/member-page" element={<UserPage />} />
                <Route path="/help" element={<HelpPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <Footer />
            <AiAssistant />
            <AuthenticationModal
                signupOpen={signupOpen}
                loginOpen={loginOpen}
                handleSignupClose={() => setSignupOpen(false)}
                handleLoginClose={() => setLoginOpen(false)}
            />
        </>
    );
}

export default App;
