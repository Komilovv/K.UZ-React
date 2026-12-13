import { Box, Button, Container } from "@mui/material";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import Header, { type HeaderProps } from "./Header";
import "../../../css/home.css";

export default function HomeNavbar(props: HeaderProps) {
    const { t } = useTranslation();

    return (
        <>
            <Header {...props} />
            <Box className="hero">
                <Container maxWidth="xl">
                    <div className="hero-content">
                        <h1>{t("heroTitle")}</h1>
                        <p>{t("heroText")}</p>
                        <Button component={Link} to="/products" className="pill-button">
                            {t("shopNow")}
                        </Button>
                    </div>
                </Container>
            </Box>
        </>
    );
}
