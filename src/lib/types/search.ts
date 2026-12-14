export interface CartItem {
    _id: string;
    quantity: number;
    name: string;
    price: number;
    image: string;
    left: number; // stock, so the quantity can't go above it
}
