import { ProductCategory } from "../enums/product.enum";

// Free-to-use photos from Unsplash (https://unsplash.com/license).
// To use your own picture, put it in public/categories/ and set image: "/categories/hair.jpg"
const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&h=400&q=70`;

export interface CategoryCard {
    value: ProductCategory;
    image: string;
    color: string; // shown while the picture loads, or if it fails
}

export const categoryCards: CategoryCard[] = [
    { value: ProductCategory.SKIN_CARE, image: photo("1764585966150-13611b2fee39"), color: "#d8c4b0" },
    { value: ProductCategory.MAKE_UP, image: photo("1518715982419-9015401820ce"), color: "#b76e79" },
    { value: ProductCategory.HAIR, image: photo("1749856727296-481414df24e5"), color: "#c9a98f" },
    { value: ProductCategory.BODY, image: photo("1709551264885-06719a695b4c"), color: "#d9cfc4" },
    { value: ProductCategory.WOMEN, image: photo("1508771400123-e194ad75c0e3"), color: "#d8a7ae" },
    { value: ProductCategory.MEN, image: photo("1598634222670-87c5f558119c"), color: "#2b2b2b" },
];
