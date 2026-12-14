import { Badge, Box, Button, Container, IconButton, Menu, MenuItem, Select, Stack } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutlined";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useState } from "react";
import { Link, NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import { languages } from "../../../lib/i18n";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/navbar.css";

export interface HeaderProps {
    cartCount: number;
    setSignupOpen: (open: boolean) => void;
    setLoginOpen: (open: boolean) => void;
    handleLogoutRequest: () => void;
}

export default function Header({ cartCount, setSignupOpen, setLoginOpen, handleLogoutRequest }: HeaderProps) {
    const { authMember } = useGlobals();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
    const { t, i18n } = useTranslation();

    return (
        <header className="header">
            <Box className="promo-bar">{t("promo")}</Box>
            <Container maxWidth="xl">
                <Stack className="navbar">
                    <Link to="/" className="navbar-logo">
                        <img src="/kuz-logo.svg" alt="K.UZ Cosmetics" />
                    </Link>

                    <nav className="navbar-links">
                        <NavLink to="/" end>{t("home")}</NavLink>
                        <NavLink to="/products">{t("products")}</NavLink>
                        {authMember && <NavLink to="/orders">{t("orders")}</NavLink>}
                        {authMember && <NavLink to="/member-page">{t("myPage")}</NavLink>}
                        <NavLink to="/help">{t("help")}</NavLink>
                    </nav>

                    <Stack className="navbar-actions">
                        <Select
                            className="language-select"
                            variant="standard"
                            disableUnderline
                            value={i18n.language}
                            onChange={(e) => i18n.changeLanguage(e.target.value)}
                        >
                            {languages.map((lang) => (
                                <MenuItem key={lang.code} value={lang.code}>{lang.label}</MenuItem>
                            ))}
                        </Select>
                        <IconButton aria-label={t("search")}>
                            <SearchOutlinedIcon />
                        </IconButton>
                        {authMember ? (
                            <>
                                <IconButton aria-label={t("account")} onClick={(e) => setAnchorEl(e.currentTarget)}>
                                    <PersonOutlineIcon />
                                </IconButton>
                                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
                                    <MenuItem disabled>{authMember.memberNick}</MenuItem>
                                    <MenuItem
                                        onClick={() => {
                                            setAnchorEl(null);
                                            handleLogoutRequest();
                                        }}
                                    >
                                        {t("logout")}
                                    </MenuItem>
                                </Menu>
                            </>
                        ) : (
                            <>
                                <Button className="auth-button" onClick={() => setLoginOpen(true)}>
                                    {t("login")}
                                </Button>
                                <Button className="auth-button signup" onClick={() => setSignupOpen(true)}>
                                    {t("signup")}
                                </Button>
                            </>
                        )}
                        <IconButton aria-label={t("basket")}>
                            <Badge badgeContent={cartCount} className="basket-badge">
                                <ShoppingBagOutlinedIcon />
                            </Badge>
                        </IconButton>
                    </Stack>
                </Stack>
            </Container>
        </header>
    );
}
