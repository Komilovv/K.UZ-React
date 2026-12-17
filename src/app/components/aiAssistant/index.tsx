import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import { useTranslation } from "react-i18next";
import "../../../lib/aiTranslations";
import "../../../css/aiAssistant.css";

// Floating AI advisor shown on every page. For now the panel only says "coming soon";
// the recommendation form goes here once the backend endpoint exists.
export default function AiAssistant() {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);

    // Escape closes the panel
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [open]);

    return (
        <div className="ai-assistant">
            {open && (
                <section className="ai-panel" id="ai-panel" role="dialog" aria-label={t("aiTitle")}>
                    <header className="ai-panel-head">
                        <AutoAwesomeIcon />
                        <strong>{t("aiTitle")}</strong>
                        <IconButton size="small" onClick={() => setOpen(false)} aria-label={t("aiClose")}>
                            <CloseRoundedIcon fontSize="small" />
                        </IconButton>
                    </header>
                    <div className="ai-panel-body">
                        <span className="ai-soon-icon">
                            <AutoAwesomeIcon />
                        </span>
                        <h3>{t("aiSoonTitle")}</h3>
                        <p>{t("aiSoonText")}</p>
                    </div>
                </section>
            )}

            <button
                type="button"
                className="ai-fab"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="ai-panel"
            >
                <AutoAwesomeIcon />
                <span>{t("aiButton")}</span>
            </button>
        </div>
    );
}
