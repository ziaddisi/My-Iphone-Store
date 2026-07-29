import { useMemo } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { CssBaseline, ThemeProvider } from "@mui/material";
import  queryClient  from "../config/queryClient";
import AuthProvider from "../context/AuthContext";
import  CartProvider  from "../context/CartContext";
import useUiStore from "../store/uiStore";
import { createAppTheme } from "../theme/appTheme";

function AppProviders({ children }) {
  const { language, theme } = useUiStore();
  const direction = language === "ar" ? "rtl" : "ltr";
  const muiTheme = useMemo(() => createAppTheme(theme, direction), [theme, direction]);

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>{children}</CartProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
export default AppProviders;
