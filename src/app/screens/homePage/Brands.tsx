import { useState } from "react";
import { brands, type Brand } from "../../../lib/data/brands";
import "../../../css/brands.css";

function BrandLogo({ brand }: { brand: Brand }) {
    const [failed, setFailed] = useState(false);

    return (
        <li className="brand-item">
            {failed ? (
                <span className="brand-name">{brand.name}</span>
            ) : (
                <img src={brand.logo} alt={brand.name} loading="lazy" onError={() => setFailed(true)} />
            )}
        </li>
    );
}

export default function Brands() {
    return (
        // dir="ltr": the logos always move from right to left, also in Arabic
        <section className="brands" dir="ltr" aria-label="Brands">
            <ul className="brands-track">
                {/* the list twice, so the loop has no gap */}
                {[...brands, ...brands].map((brand, index) => (
                    <BrandLogo key={index} brand={brand} />
                ))}
            </ul>
        </section>
    );
}
