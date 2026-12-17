import { Container } from "@mui/material";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { categoryCards } from "../../../lib/data/categories";
import "../../../css/categories.css";

export default function Categories() {
    const { t } = useTranslation();

    return (
        <Container maxWidth="xl" className="home-section">
            <h2 className="section-title">{t("categories")}</h2>
            <div className="category-row">
                {categoryCards.map(({ value, image, color }) => (
                    <Link key={value} to={`/products?category=${value}`} className="category-link">
                        <span
                            className="category-photo"
                            style={{ backgroundColor: color, backgroundImage: `url(${image})` }}
                        />
                        {t(`category.${value}`)}
                    </Link>
                ))}
            </div>
        </Container>
    );
}
