import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import AppProviders from "./layouts/AppProviders";
import "./config/i18n";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ErrorBoundary>
      <AppProviders>
        <App />
      </AppProviders>
    </ErrorBoundary>
  </React.StrictMode>
);
