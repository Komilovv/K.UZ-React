import { ProductCategory, ProductStatus } from "../enums/product.enum";

export interface Product {
    _id: string;
    productStatus: ProductStatus;
    productCategory: ProductCategory;
    productName: string;
    productPrice: number;
    productLeftCount: number;
    productDesc?: string;
    productImages: string[];
    productViews: number;
    createdAt: string;
    updatedAt: string;
}

export interface ProductInquiry {
    order: string;
    page: number;
    limit: number;
    productCategory?: ProductCategory;
    search?: string;
}
