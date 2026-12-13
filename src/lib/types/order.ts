import { OrderStatus } from "../enums/order.enum";

export interface OrderItem {
    _id: string;
    itemQuantity: number;
    itemPrice: number;
    productId: string;
    orderId: string;
}

export interface Order {
    _id: string;
    orderTotal: number;
    orderDelivery: number;
    orderStatus: OrderStatus;
    memberId: string;
    createdAt: string;
    updatedAt: string;
    orderItems?: OrderItem[];
}
