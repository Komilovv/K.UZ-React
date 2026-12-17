import { Button } from "@mui/material";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { banners } from "../../../lib/data/banners";
import "swiper/css";
import "swiper/css/pagination";
import "../../../css/hero.css";

export default function HeroSlider() {
    const { t, i18n } = useTranslation();

    return (
        <Swiper
            key={i18n.language} // restarts the slider when the direction changes (Arabic)
            dir={i18n.language === "ar" ? "rtl" : "ltr"}
            className="hero-slider"
            modules={[Autoplay, Pagination]}
            loop
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
        >
            {banners.map((banner) => (
                <SwiperSlide key={banner.key}>
                    <div
                        className={`hero-slide${banner.fit ? " hero-fit" : ""}`}
                        style={{
                            backgroundColor: banner.color,
                            backgroundImage: `url(${banner.image})`,
                            backgroundPosition: banner.position ?? "center",
                        }}
                    >
                        {banner.fit && (
                            <>
                                <div className="hero-blur" style={{ backgroundImage: `url(${banner.image})` }} />
                                <img className="hero-photo" src={banner.image} alt="" />
                            </>
                        )}
                        <div className="hero-slide-content">
                            <h1>{t(`banner.${banner.key}.title`)}</h1>
                            <p>{t(`banner.${banner.key}.text`)}</p>
                            <Button component={Link} to={banner.link} className="pill-button hero-button">
                                {t("shopNow")}
                            </Button>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
