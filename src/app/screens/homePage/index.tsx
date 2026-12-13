import { useEffect } from "react";
import { useDispatch } from "react-redux";
import NewProducts from "./NewProducts";
import Categories from "./Categories";
import PopularProducts from "./PopularProducts";
import { setNewProducts, setPopularProducts } from "./slice";
import ProductService from "../../services/ProductService";
import "../../../css/home.css";

export default function HomePage() {
    const dispatch = useDispatch();

    useEffect(() => {
        const product = new ProductService();

        product
            .getProducts({ page: 1, limit: 4, order: "createdAt" })
            .then((data) => dispatch(setNewProducts(data)))
            .catch((err) => console.log(err));

        product
            .getProducts({ page: 1, limit: 4, order: "productViews" })
            .then((data) => dispatch(setPopularProducts(data)))
            .catch((err) => console.log(err));
    }, [dispatch]);

    return (
        <main className="homepage">
            <NewProducts />
            <Categories />
            <PopularProducts />
        </main>
    );
}
