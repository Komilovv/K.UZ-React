import { useEffect, useState } from "react";
import type { CartItem } from "../../lib/types/search";
import type { Product } from "../../lib/types/product";

const readCart = (): CartItem[] => {
    const data = localStorage.getItem("cartData");
    return data ? JSON.parse(data) : [];
};

export const toCartItem = (product: Product, quantity = 1): CartItem => ({
    _id: product._id,
    quantity,
    name: product.productName,
    price: product.productPrice,
    image: product.productImages[0],
    left: product.productLeftCount,
});

const useBasket = () => {
    const [cartItems, setCartItems] = useState<CartItem[]>(readCart);

    useEffect(() => {
        localStorage.setItem("cartData", JSON.stringify(cartItems));
    }, [cartItems]);

    /** HANDLERS **/
    const onAdd = (input: CartItem) => {
        setCartItems((items) => {
            const exist = items.find((item) => item._id === input._id);
            if (!exist) return [...items, input];

            const quantity = Math.min(exist.quantity + input.quantity, input.left);
            return items.map((item) => (item._id === input._id ? { ...input, quantity } : item));
        });
    };

    const onRemove = (input: CartItem) => {
        setCartItems((items) =>
            items
                .map((item) => (item._id === input._id ? { ...item, quantity: item.quantity - 1 } : item))
                .filter((item) => item.quantity > 0)
        );
    };

    const onDelete = (input: CartItem) => {
        setCartItems((items) => items.filter((item) => item._id !== input._id));
    };

    const onDeleteAll = () => setCartItems([]);

    return { cartItems, onAdd, onRemove, onDelete, onDeleteAll };
};

export default useBasket;
