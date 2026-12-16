import { useState } from "react";
import { Accordion, AccordionDetails, AccordionSummary, Box, Container, Tab, Tabs } from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useTranslation } from "react-i18next";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import { contact } from "../../../lib/data/contact";
import "../../../css/help.css";

export default function HelpPage() {
    const { t, i18n } = useTranslation();
    const [tab, setTab] = useState("faq");
    const language = i18n.language.split("-")[0];

    return (
        <Container maxWidth="md" className="help-page">
            <h1 className="page-title">{t("help")}</h1>

            <Tabs value={tab} onChange={(_, value) => setTab(value)} className="help-tabs">
                <Tab label={t("faq")} value="faq" />
                <Tab label={t("terms")} value="terms" />
                <Tab label={t("contact")} value="contact" />
            </Tabs>

            {tab === "faq" &&
                (faq[language] ?? faq.en).map((item) => (
                    <Accordion key={item.question} disableGutters elevation={0} className="help-faq">
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>{item.question}</AccordionSummary>
                        <AccordionDetails>{item.answer}</AccordionDetails>
                    </Accordion>
                ))}

            {tab === "terms" && (
                <ol className="help-terms">
                    {(terms[language] ?? terms.en).map((text) => (
                        <li key={text}>{text}</li>
                    ))}
                </ol>
            )}

            {tab === "contact" && (
                <Box className="help-contact">
                    <strong>{t("email")}</strong>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <strong>{t("phone")}</strong>
                    <a href={`tel:${contact.phone}`} dir="ltr">{contact.phone}</a>
                    <strong>{t("address")}</strong>
                    <span>{contact.address}</span>
                </Box>
            )}
        </Container>
    );
}
