import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/retro-os.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
