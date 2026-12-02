import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";
import { StyledEngineProvider, ThemeProvider } from "@mui/material/styles";
import { App } from "./app/App";
import { ContextProvider } from "./app/context/ContextProvider";
import { store } from "./app/store";
import { theme } from "./app/theme";
import "./app/css/app.css";

// Keep old links such as /#/admin working after the router change.
const { pathname, hash, origin } = window.location;
if (pathname === "/" && hash.startsWith("#/")) {
  window.history.replaceState(window.history.state, "", origin + hash.slice(1));
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <ContextProvider>
        <StyledEngineProvider injectFirst>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ThemeProvider>
        </StyledEngineProvider>
      </ContextProvider>
    </Provider>
  </StrictMode>,
);
