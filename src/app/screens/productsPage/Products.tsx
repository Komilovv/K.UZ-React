import { useEffect } from "react";
import { Box, Button, Container, MenuItem, Pagination, Select, Stack, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router";
import { useTranslation } from "react-i18next";
import ProductCard from "../../components/products/ProductCard";
import ProductService from "../../services/ProductService";
import { ProductCategory } from "../../../lib/enums/product.enum";
import { retrieveProducts } from "./selector";
import { setProducts } from "./slice";
import "../../../css/home.css";
import "../../../css/products.css";

const LIMIT = 8;
const orders = ["createdAt", "productViews", "productPrice"];

import type { CartItem } from "../../../lib/types/search";

export default function Products({ onAdd }: { onAdd: (item: CartItem) => void }) {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const products = useSelector(retrieveProducts);

    // Filters live in the URL, so links like /products?category=MEN work
    const [params, setParams] = useSearchParams();
    const category = Object.values(ProductCategory).find((ele) => ele === params.get("category"));
    const order = orders.find((ele) => ele === params.get("order")) ?? "createdAt";
    const search = params.get("search") ?? "";
    const page = Math.max(1, Number(params.get("page")) || 1);

    useEffect(() => {
        let ignore = false; // skips an old response that arrives late
        const product = new ProductService();

        product
            .getProducts({ page, limit: LIMIT, order, productCategory: category, search })
            .then((data) => {
                if (!ignore) dispatch(setProducts(data));
            })
            .catch((err) => {
                console.log(err);
                if (!ignore) dispatch(setProducts([]));
            });

        return () => {
            ignore = true;
        };
    }, [page, order, category, search, dispatch]);

    /** HANDLERS **/
    const updateParam = (key: string, value: string) => {
        const next = new URLSearchParams(params);
        if (value) next.set(key, value);
        else next.delete(key);
        if (key !== "page") next.delete("page");
        setParams(next);
    };

    return (
        <Container maxWidth="xl" className="home-section">
            <h1 className="page-title">{category ? t(`category.${category}`) : t("products")}</h1>

            <Stack className="category-tabs">
                {["", ...Object.values(ProductCategory)].map((ele) => (
                    <Button
                        key={ele}
                        className={ele === (category ?? "") ? "chip active" : "chip"}
                        onClick={() => updateParam("category", ele)}
                    >
                        {ele ? t(`category.${ele}`) : t("all")}
                    </Button>
                ))}
            </Stack>

            <Stack className="products-toolbar">
                <form
                    key={search}
                    onSubmit={(e) => {
                        e.preventDefault();
                        const data = new FormData(e.currentTarget);
                        updateParam("search", String(data.get("search")).trim());
                    }}
                >
                    <TextField name="search" size="small" placeholder={t("search")} defaultValue={search} />
                </form>
                <Select size="small" value={order} onChange={(e) => updateParam("order", e.target.value)}>
                    {orders.map((ele) => (
                        <MenuItem key={ele} value={ele}>{t(`sort.${ele}`)}</MenuItem>
                    ))}
                </Select>
            </Stack>

            {products.length ? (
                <Box className="product-grid">
                    {products.map((product) => (
                        <ProductCard key={product._id} product={product} onAdd={onAdd} />
                    ))}
                </Box>
            ) : (
                <p className="no-data">{t("noProducts")}</p>
            )}

            {/* The backend sends no total, so a full page means there may be a next one */}
            <Stack className="products-paging">
                <Pagination
                    dir="ltr"
                    page={page}
                    count={products.length === LIMIT ? page + 1 : page}
                    onChange={(_, value) => updateParam("page", String(value))}
                />
            </Stack>
        </Container>
    );
}
