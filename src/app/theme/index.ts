import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: { main: "#176e69", dark: "#105550", contrastText: "#fff" },
    text: { primary: "#173638", secondary: "#526863" },
    background: { default: "#f8f7f3", paper: "#fffdf9" },
    divider: "#e2e4dc",
  },
  typography: {
    fontFamily: '"DM Sans Variable", sans-serif',
    button: {
      textTransform: "none",
      fontWeight: 700,
      letterSpacing: "0.005em",
    },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiTextField: { defaultProps: { size: "small" } },
    MuiPopover: { defaultProps: { elevation: 3 } },
  },
});
