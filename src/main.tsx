import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./app/App";
import "./lib/i18n";
import "./css/index.css";

const theme = createTheme({
    typography: {
        fontFamily: "'Jost', 'Noto Sans KR', 'Noto Sans Arabic', sans-serif",
    },
});

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Provider store={store}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <BrowserRouter>
                    <App />
                </BrowserRouter>
            </ThemeProvider>
        </Provider>
    </StrictMode>
);
