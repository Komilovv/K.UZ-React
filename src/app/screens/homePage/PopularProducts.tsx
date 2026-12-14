import { Box, Container } from "@mui/material";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { retrievePopularProducts } from "./selector";
import ProductCard from "../../components/products/ProductCard";

import type { CartItem } from "../../../lib/types/search";

export default function PopularProducts({ onAdd }: { onAdd: (item: CartItem) => void }) {
    const { t } = useTranslation();
    const products = useSelector(retrievePopularProducts);

    return (
        <Container maxWidth="xl" className="home-section">
            <h2 className="section-title">{t("popular")}</h2>
            {products.length ? (
                <Box className="product-grid">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} onAdd={onAdd} />
                    ))}
                </Box>
            ) : (
                <p className="no-data">{t("noPopular")}</p>
            )}
        </Container>
    );
}
