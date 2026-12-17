// Logos come from Wikimedia Commons. Use only brands you really sell.
// To use your own file instead, put it in public/brands/ and set logo: "/brands/name.svg"
const commons = (file: string) => `https://commons.wikimedia.org/wiki/Special:FilePath/${file}?width=300`;

export interface Brand {
    name: string;
    logo: string;
}

export const brands: Brand[] = [
    { name: "Chanel", logo: commons("Chanel_logo.svg") },
    { name: "Dior", logo: commons("Dior_Logo.svg") },
    { name: "Lancôme", logo: commons("Lancôme_logo.svg") },
    { name: "L'Oréal", logo: commons("L'Oréal_logo.svg") },
    { name: "Maybelline", logo: commons("Maybelline-Logo.svg") },
    { name: "Garnier", logo: commons("Garnier_wordmark.svg") },
    { name: "La Roche-Posay", logo: commons("La_Roche-Posay_(brand).svg") },
    { name: "Clinique", logo: commons("Clinique_logo.svg") },
    { name: "Estée Lauder", logo: commons("Estée_Lauder_Companies_Logo.svg") },
    { name: "Nivea", logo: commons("Nivea_logo.svg") },
    { name: "Dove", logo: commons("Dove_wordmark.svg") },
    { name: "Shiseido", logo: commons("Shiseido_logo.svg") },
    { name: "Innisfree", logo: commons("Innisfree-logo.svg") },
    { name: "HUGO", logo: commons("Hugo_logo_2021.svg") },
    { name: "MAC", logo: commons("MAC_Cosmetics_logo.png") },
];
