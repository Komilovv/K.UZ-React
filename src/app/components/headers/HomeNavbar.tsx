import Header, { type HeaderProps } from "./Header";
import HeroSlider from "./HeroSlider";

export default function HomeNavbar(props: HeaderProps) {
    return (
        <>
            <Header {...props} />
            <HeroSlider />
        </>
    );
}
