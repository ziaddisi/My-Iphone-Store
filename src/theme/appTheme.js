import { createTheme } from "@mui/material/styles";

export const createAppTheme = (mode = "light", direction = "ltr") =>
  createTheme({
    direction,
    palette: {
      mode,
      primary: { main: "#111827" },
      secondary: { main: "#2563eb" },
      success: { main: "#15803d" },
      background: mode === "dark" ? { default: "#0b1120", paper: "#111827" } : { default: "#f6f7fb", paper: "#ffffff" },
    },
    shape: { borderRadius: 14 },
    typography: { fontFamily: 'Inter, Arial, "Noto Sans Arabic", sans-serif', h1: { fontWeight: 800 }, h2: { fontWeight: 750 }, button: { textTransform: "none", fontWeight: 700 } },
    components: {
      MuiButton: { defaultProps: { disableElevation: true } },
      MuiCard: { styleOverrides: { root: { boxShadow: "0 10px 30px rgba(15,23,42,.08)" } } },
    },
  });
