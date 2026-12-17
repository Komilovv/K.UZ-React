import { Container } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ScheduleOutlinedIcon from "@mui/icons-material/ScheduleOutlined";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { useGlobals } from "../../hooks/useGlobals";
import { contact } from "../../../lib/data/contact";
import "../../../css/footer.css";

const socials = [
    { name: "Facebook", href: contact.facebook, Icon: FacebookIcon },
    { name: "X", href: contact.x, Icon: XIcon },
    { name: "Instagram", href: contact.instagram, Icon: InstagramIcon },
    { name: "YouTube", href: contact.youtube, Icon: YouTubeIcon },
];

export default function Footer() {
    const { t } = useTranslation();
    const { authMember } = useGlobals();

    return (
        <footer className="footer">
            <Container maxWidth="xl">
                <div className="footer-content">
                    <div className="footer-about">
                        <Link to="/" className="footer-logo" aria-label="K.UZ Cosmetics">
                            <span className="footer-logo-text">
                                K<em>.</em>UZ
                            </span>
                            <small>COSMETICS</small>
                        </Link>
                        <p>{t("footerText")}</p>
                        <div className="footer-socials">
                            {socials.map(({ name, href, Icon }) => (
                                <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}>
                                    <Icon />
                                </a>
                            ))}
                        </div>
                    </div>

                    <nav className="footer-column">
                        <h4>{t("fields")}</h4>
                        <Link to="/">{t("home")}</Link>
                        <Link to="/products">{t("products")}</Link>
                        {authMember && <Link to="/orders">{t("orders")}</Link>}
                        {authMember && <Link to="/member-page">{t("myPage")}</Link>}
                        <Link to="/help">{t("help")}</Link>
                    </nav>

                    <div className="footer-column">
                        <h4>{t("contactUs")}</h4>
                        <p>
                            <PlaceOutlinedIcon />
                            <span>{contact.address}</span>
                        </p>
                        <p>
                            <PhoneOutlinedIcon />
                            <a href={`tel:${contact.phone}`} dir="ltr">
                                {contact.phone}
                            </a>
                        </p>
                        <p>
                            <EmailOutlinedIcon />
                            <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        </p>
                        <p>
                            <ScheduleOutlinedIcon />
                            <span>
                                {t("openEveryDay")} <span dir="ltr">{contact.hours}</span>
                            </span>
                        </p>
                    </div>
                </div>

                <p className="footer-rights">
                    © {new Date().getFullYear()} K.UZ Cosmetics. {t("allRights")}
                </p>
            </Container>
        </footer>
    );
}
