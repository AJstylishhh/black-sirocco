import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Sirocco } from "./components/sirocco-game";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Sirocco />
  </StrictMode>
);
