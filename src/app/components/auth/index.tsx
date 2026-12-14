import { useState, type FormEvent } from "react";
import { Button, Dialog, DialogContent, Stack, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../../../lib/sweetAlert";
import "../../../css/auth.css";

interface AuthenticationModalProps {
    signupOpen: boolean;
    loginOpen: boolean;
    handleSignupClose: () => void;
    handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
    const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
    const { t } = useTranslation();
    const { setAuthMember } = useGlobals();
    const [loading, setLoading] = useState(false);

    /** HANDLERS **/
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const value = (name: string) => String(data.get(name) ?? "").trim();
        const login = { memberNick: value("memberNick"), memberPassword: value("memberPassword") };

        try {
            setLoading(true);
            const member = new MemberService();
            const result = signupOpen
                ? await member.signup({ ...login, memberPhone: value("memberPhone") })
                : await member.login(login);

            setAuthMember(result);
            handleClose();
            sweetTopSuccessAlert(t("welcome", { name: result.memberNick }));
        } catch (err) {
            sweetErrorHandling(err);
        } finally {
            setLoading(false);
        }
    };

    const handleClose = () => {
        handleSignupClose();
        handleLoginClose();
    };

    return (
        <Dialog open={signupOpen || loginOpen} onClose={handleClose} fullWidth maxWidth="xs">
            <DialogContent>
                <form onSubmit={handleSubmit}>
                    <Stack className="auth-form">
                        <h2>{t(signupOpen ? "signup" : "login")}</h2>
                        <TextField name="memberNick" label={t("username")} autoComplete="username" required />
                        {signupOpen && (
                            <TextField name="memberPhone" label={t("phone")} type="tel" autoComplete="tel" required />
                        )}
                        <TextField
                            name="memberPassword"
                            label={t("password")}
                            type="password"
                            autoComplete={signupOpen ? "new-password" : "current-password"}
                            required
                        />
                        <Button type="submit" className="auth-submit" disabled={loading}>
                            {t(signupOpen ? "signup" : "login")}
                        </Button>
                    </Stack>
                </form>
            </DialogContent>
        </Dialog>
    );
}
