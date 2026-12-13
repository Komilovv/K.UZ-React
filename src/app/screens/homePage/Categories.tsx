import { Box, Container } from "@mui/material";
import BrushOutlinedIcon from "@mui/icons-material/BrushOutlined";
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined";
import ContentCutIcon from "@mui/icons-material/ContentCut";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import ManOutlinedIcon from "@mui/icons-material/ManOutlined";
import WomanOutlinedIcon from "@mui/icons-material/WomanOutlined";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { ProductCategory } from "../../../lib/enums/product.enum";

const categories = [
    { value: ProductCategory.SKIN_CARE, Icon: SpaOutlinedIcon },
    { value: ProductCategory.MAKE_UP, Icon: BrushOutlinedIcon },
    { value: ProductCategory.HAIR, Icon: ContentCutIcon },
    { value: ProductCategory.BODY, Icon: BathtubOutlinedIcon },
    { value: ProductCategory.WOMEN, Icon: WomanOutlinedIcon },
    { value: ProductCategory.MEN, Icon: ManOutlinedIcon },
];

export default function Categories() {
    const { t } = useTranslation();

    return (
        <Container maxWidth="xl" className="home-section">
            <h2 className="section-title">{t("categories")}</h2>
            <Box className="category-list">
                {categories.map(({ value, Icon }) => (
                    <Link key={value} to={`/products?category=${value}`} className="category-item">
                        <span className="category-circle">
                            <Icon />
                        </span>
                        {t(`category.${value}`)}
                    </Link>
                ))}
            </Box>
        </Container>
    );
}
