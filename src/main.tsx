import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
// opsz: i titoli grandi usano la "dimensione ottica" che dà carattere a Bricolage.
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/dm-sans";
import "@fontsource/space-mono/700.css";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento #root non trovato nell'HTML.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
