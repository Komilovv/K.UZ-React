import { Avatar, Box, Container } from "@mui/material";
import { Navigate } from "react-router";
import { useTranslation } from "react-i18next";
import Settings from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import "../../../css/userPage.css";

export default function UserPage() {
    const { t } = useTranslation();
    const { authMember } = useGlobals();

    if (!authMember) return <Navigate to="/" replace />;

    return (
        <Container maxWidth="lg" className="user-page">
            <Box>
                <h1 className="page-title">{t("myPage")}</h1>
                <Settings />
            </Box>

            <Box className="user-card">
                <Avatar
                    src={authMember.memberImage ? `${serverApi}/${authMember.memberImage}` : undefined}
                    alt={authMember.memberNick}
                />
                <strong>{authMember.memberNick}</strong>
                <span>{t("points", { points: authMember.memberPoints ?? 0 })}</span>
                {authMember.memberAddress && <span>{authMember.memberAddress}</span>}
                {authMember.memberDesc && <p>{authMember.memberDesc}</p>}
            </Box>
        </Container>
    );
}
