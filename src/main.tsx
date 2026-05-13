import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // Убедитесь, что здесь подключен Tailwind
import { ThemeProvider } from "next-themes";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    {/* Атрибут defaultTheme задает тему по умолчанию */}
    <ThemeProvider attribute="class" defaultTheme="light">
      <App />
    </ThemeProvider>
  </React.StrictMode>
);