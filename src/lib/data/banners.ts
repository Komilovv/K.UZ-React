// Pictures are in the public/banners folder
export interface Banner {
    key: "arab" | "couple" | "hugo" | "perfume";
    image: string;
    color: string; // shown while the picture loads
    link: string;
    position?: string; // which part of the picture stays visible, default: center
    fit?: boolean; // show the whole picture over a blurred copy of itself
}

export const banners: Banner[] = [
    { key: "perfume", image: "/banners/perfume.jpg", color: "#b76e79", link: "/products?category=WOMEN" },
    { key: "hugo", image: "/banners/hugo.jpg", color: "#2b2b2b", link: "/products?category=MEN", position: "center 70%" },
    { key: "arab", image: "/banners/arab.jpg", color: "#8a6a4f", link: "/products" },
    { key: "couple", image: "/banners/couple.jpg", color: "#d8a7ae", link: "/products", fit: true },
];
