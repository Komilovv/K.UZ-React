import { Avatar, Box } from "@mui/material";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "../../store";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { formatPrice } from "../../../lib/format";

export default function OrdersSidebar() {
    const { t } = useTranslation();
    const { authMember } = useGlobals();
    const { pausedOrders, processOrders, finishedOrders } = useSelector((state: RootState) => state.ordersPage);

    if (!authMember) return null;

    // Paused orders are not paid yet, so they are not counted as spent
    const spent = [...processOrders, ...finishedOrders].reduce((sum, order) => sum + order.orderTotal, 0);
    const rows = [
        { label: t("ordersPaused"), count: pausedOrders.length },
        { label: t("ordersInProcess"), count: processOrders.length },
        { label: t("ordersFinished"), count: finishedOrders.length },
    ];

    return (
        <aside className="orders-side">
            <Box className="side-card side-profile">
                <Avatar
                    src={authMember.memberImage ? `${serverApi}/${authMember.memberImage}` : undefined}
                    alt={authMember.memberNick}
                />
                <strong>{authMember.memberNick}</strong>
                <span className="side-points">
                    <StarRoundedIcon />
                    {t("points", { points: authMember.memberPoints ?? 0 })}
                </span>
                {authMember.memberAddress && (
                    <p className="side-address">
                        <LocationOnOutlinedIcon />
                        <span>{authMember.memberAddress}</span>
                    </p>
                )}
            </Box>

            <Box className="side-card side-summary">
                <h3>{t("ordersSummary")}</h3>
                {rows.map((row) => (
                    <p key={row.label}>
                        <span>{row.label}</span>
                        <strong>{row.count}</strong>
                    </p>
                ))}
                <p className="side-spent">
                    <span>{t("ordersSpent")}</span>
                    <strong dir="ltr">{formatPrice(spent)}</strong>
                </p>
                <p className="side-note">
                    <LocalShippingOutlinedIcon />
                    <span>{t("promo")}</span>
                </p>
            </Box>
        </aside>
    );
}
