import axios from "axios";
import { serverApi } from "../../lib/config";
import type { CartItem } from "../../lib/types/search";
import type { Order } from "../../lib/types/order";

class OrderService {
    private readonly path: string;

    constructor() {
        this.path = serverApi;
    }

    public async createOrder(input: CartItem[]): Promise<Order> {
        try {
            const orderItems = input.map((item) => ({
                itemQuantity: item.quantity,
                itemPrice: item.price,
                productId: item._id,
            }));

            const url = this.path + "/order/create";
            const result = await axios.post(url, orderItems, { withCredentials: true });
            return result.data;
        } catch (err) {
            console.log("Error, createOrder:", err);
            throw err;
        }
    }
}

export default OrderService;
