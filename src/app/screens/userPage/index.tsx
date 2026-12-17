import { Container } from "@mui/material";
import { Navigate } from "react-router";
import Settings from "./Settings";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/userPage.css";

export default function UserPage() {
    const { authMember } = useGlobals();

    if (!authMember) return <Navigate to="/" replace />;

    return (
        <Container maxWidth="lg" className="user-page">
            <Settings />
        </Container>
    );
}
