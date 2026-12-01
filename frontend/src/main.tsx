
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { NotificationProvider } from "./context/notificationContext";
import { AppProvider } from "./context/AppContext";

// Global CSS
import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <AppProvider>
      <AuthProvider>
        <NotificationProvider>
          <App />
        </NotificationProvider>
      </AuthProvider>
    </AppProvider>
  </React.StrictMode>
);

