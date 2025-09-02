import { createRoot } from "react-dom/client";
import "./index.css";
import { ThemeContextProvider } from "./contexs/ThemeContex";
import AuthContextProvider from "./contexs/AuthContext";
import Router from "./router"
createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
    <ThemeContextProvider>
      <Router/>
    </ThemeContextProvider>
  </AuthContextProvider>
);
