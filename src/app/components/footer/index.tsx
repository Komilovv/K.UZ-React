import { Container } from "@mui/material";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import "../../../css/footer.css";

export default function Footer() {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <Container maxWidth="xl" className="footer-content">
                <div>
                    <h3>K.UZ Cosmetics</h3>
                    <p>{t("footerText")}</p>
                </div>
                <nav>
                    <Link to="/">{t("home")}</Link>
                    <Link to="/products">{t("products")}</Link>
                    <Link to="/help">{t("help")}</Link>
                </nav>
            </Container>
            <p className="footer-rights">© {new Date().getFullYear()} K.UZ Cosmetics</p>
        </footer>
    );
}
