import { useEffect, useState } from "react";
import { Box, Button, Container, IconButton, Stack } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import ProductService from "../../services/ProductService";
import { serverApi } from "../../../lib/config";
import { formatPrice } from "../../../lib/format";
import { retrieveChosenProduct } from "./selector";
import { setChosenProduct } from "./slice";
import { toCartItem } from "../../hooks/useBasket";
import "../../../css/products.css";

import type { CartItem } from "../../../lib/types/search";

export default function ChosenProduct({ onAdd }: { onAdd: (item: CartItem) => void }) {
    const { t } = useTranslation();
    const { productId } = useParams();
    const dispatch = useDispatch();
    const chosenProduct = useSelector(retrieveChosenProduct);
    const [quantity, setQuantity] = useState(1);
    const [failedId, setFailedId] = useState<string>();

    useEffect(() => {
        if (!productId) return;
        const product = new ProductService();

        product
            .getProduct(productId)
            .then((data) => dispatch(setChosenProduct(data)))
            .catch((err) => {
                console.log(err);
                setFailedId(productId);
            });
    }, [productId, dispatch]);

    // Don't show the previously opened product while the new one is loading
    if (!chosenProduct || chosenProduct._id !== productId)
        return <p className="no-data">{t(failedId === productId ? "noProducts" : "loading")}</p>;

    const left = chosenProduct.productLeftCount;

    return (
        <Container maxWidth="xl" className="home-section">
            <nav className="breadcrumb">
                <Link to="/">{t("home")}</Link> /{" "}
                <Link to={`/products?category=${chosenProduct.productCategory}`}>
                    {t(`category.${chosenProduct.productCategory}`)}
                </Link>{" "}
                / <strong>{chosenProduct.productName}</strong>
            </nav>

            <Box className="chosen">
                <Box className="chosen-slider">
                    <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }}>
                        {chosenProduct.productImages.map((image) => (
                            <SwiperSlide key={image}>
                                <img src={`${serverApi}/${image}`} alt={chosenProduct.productName} />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </Box>

                <Box>
                    <p className="product-card-category">{t(`category.${chosenProduct.productCategory}`)}</p>
                    <h1 className="chosen-name">{chosenProduct.productName}</h1>
                    <span className="chosen-views">
                        <VisibilityOutlinedIcon fontSize="small" /> {chosenProduct.productViews}
                    </span>
                    <p className="chosen-price" dir="ltr">{formatPrice(chosenProduct.productPrice)}</p>
                    <p className="chosen-desc">{chosenProduct.productDesc}</p>

                    <Stack className="chosen-buy">
                        <Stack className="quantity" dir="ltr">
                            <IconButton aria-label="-" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>
                                <RemoveIcon />
                            </IconButton>
                            <span>{quantity}</span>
                            <IconButton aria-label="+" disabled={quantity >= left} onClick={() => setQuantity(quantity + 1)}>
                                <AddIcon />
                            </IconButton>
                        </Stack>
                        <Button
                            className="pill-button buy"
                            disabled={left < 1}
                            onClick={() => onAdd(toCartItem(chosenProduct, quantity))}
                        >
                            {t(left < 1 ? "outOfStock" : "addToBasket")}
                        </Button>
                    </Stack>

                    <p className="chosen-delivery">{t("delivery")}</p>
                </Box>
            </Box>
        </Container>
    );
}
