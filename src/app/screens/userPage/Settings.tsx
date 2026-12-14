import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Avatar, Box, Button, Stack, TextField } from "@mui/material";
import { useTranslation } from "react-i18next";
import Swal from "sweetalert2";
import MemberService from "../../services/MemberService";
import { useGlobals } from "../../hooks/useGlobals";
import { serverApi } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSuccessAlert } from "../../../lib/sweetAlert";
import type { MemberUpdateInput } from "../../../lib/types/member";

const IMAGE_TYPES = ["image/jpg", "image/jpeg", "image/png"];

export default function Settings() {
    const { t } = useTranslation();
    const { authMember, setAuthMember } = useGlobals();
    const [input, setInput] = useState<MemberUpdateInput>({
        memberNick: authMember?.memberNick ?? "",
        memberPhone: authMember?.memberPhone ?? "",
        memberAddress: authMember?.memberAddress ?? "",
        memberDesc: authMember?.memberDesc ?? "",
    });
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);

    // Free the preview URL when the picture changes or the page closes
    useEffect(() => () => URL.revokeObjectURL(preview), [preview]);

    const savedImage = authMember?.memberImage ? `${serverApi}/${authMember.memberImage}` : undefined;

    /** HANDLERS **/
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setInput((prev) => ({ ...prev, [name]: value }));
    };

    const handleImage = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!IMAGE_TYPES.includes(file.type)) {
            Swal.fire({ icon: "error", text: t("imageFormats") });
            return;
        }
        setInput((prev) => ({ ...prev, memberImage: file }));
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            setLoading(true);
            const result = await new MemberService().updateMember(input);
            setAuthMember(result);
            sweetTopSuccessAlert(t("saved"));
        } catch (err) {
            sweetErrorHandling(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack className="settings">
                <Box className="settings-image">
                    <Avatar src={preview || savedImage} alt={authMember?.memberNick} />
                    <Box>
                        <Button component="label" className="settings-upload">
                            {t("uploadImage")}
                            <input type="file" accept={IMAGE_TYPES.join(",")} hidden onChange={handleImage} />
                        </Button>
                        <p>{t("imageFormats")}</p>
                    </Box>
                </Box>

                <TextField name="memberNick" label={t("username")} value={input.memberNick} onChange={handleChange} required />
                <TextField name="memberPhone" label={t("phone")} type="tel" value={input.memberPhone} onChange={handleChange} required />
                <TextField name="memberAddress" label={t("address")} value={input.memberAddress} onChange={handleChange} />
                <TextField name="memberDesc" label={t("description")} value={input.memberDesc} onChange={handleChange} multiline rows={4} />

                <Button type="submit" className="settings-save" disabled={loading}>
                    {t("save")}
                </Button>
            </Stack>
        </form>
    );
}
