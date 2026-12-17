import { Box, IconButton } from "@mui/material";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import type { Product } from "../../../lib/types/product";
import { serverApi } from "../../../lib/config";
import { formatPrice } from "../../../lib/format";
import { toCartItem } from "../../hooks/useBasket";
import type { CartItem } from "../../../lib/types/search";
import "../../../css/productCard.css";

interface ProductCardProps {
    product: Product;
    onAdd: (item: CartItem) => void;
}

export default function ProductCard({ product, onAdd }: ProductCardProps) {
    const { t } = useTranslation();
    const image = product.productImages[0];
    const left = product.productLeftCount;

    return (
        <Box className="product-card">
            <Box className="product-card-media">
                <Link to={`/products/${product._id}`}>
                    {image && <img src={`${serverApi}/${image}`} alt={product.productName} />}
                </Link>
                <IconButton className="product-card-bag" aria-label={t("addToBasket")} disabled={left < 1}
                    onClick={() => onAdd(toCartItem(product))}
                >
                    <ShoppingBagOutlinedIcon />
                </IconButton>
                {left < 5 && (
                    <span className="product-card-stock">{t(left < 1 ? "outOfStock" : "lowStock")}</span>
                )}
            </Box>
            <p className="product-card-category">{t(`category.${product.productCategory}`)}</p>
            <p className="product-card-name">{product.productName}</p>
            <p className="product-card-price" dir="ltr">{formatPrice(product.productPrice)}</p>
        </Box>
    );
}
