import { useState, type FormEvent } from "react";
import { Box, IconButton, InputBase, Popover } from "@mui/material";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";

export default function Search() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

    /** HANDLERS **/
    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const text = String(new FormData(e.currentTarget).get("search")).trim();
        if (!text) return;

        setAnchorEl(null);
        navigate(`/products?search=${encodeURIComponent(text)}`);
    };

    return (
        <>
            <IconButton aria-label={t("search")} onClick={(e) => setAnchorEl(e.currentTarget)}>
                <SearchOutlinedIcon />
            </IconButton>

            <Popover
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => setAnchorEl(null)}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
                transformOrigin={{ vertical: "top", horizontal: "center" }}
            >
                <Box component="form" className="header-search" onSubmit={handleSubmit}>
                    <InputBase name="search" placeholder={t("search")} autoFocus fullWidth />
                    <IconButton type="submit" aria-label={t("search")}>
                        <SearchOutlinedIcon />
                    </IconButton>
                </Box>
            </Popover>
        </>
    );
}
