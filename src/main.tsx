import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./app/App";
import i18n from "./i18n";
import { langFromPathname } from "./app/locale";
import { preloadRoute } from "./app/routes";

const container = document.getElementById("root")!;
const lang = langFromPathname(window.location.pathname);
if (i18n.language !== lang) i18n.changeLanguage(lang);

async function boot() {
  const isPrerendered =
    container.childElementCount > 0 && !container.querySelector(".boot-shell");
  const isNotFound = container.dataset.prerenderStatus === "404";

  if (isPrerendered && !isNotFound) {
    // Resolve the lazy route chunk before hydrating so the first client render
    // matches the prerendered markup (no Suspense fallback or hydration gap).
    await preloadRoute(window.location.pathname);
    hydrateRoot(
      container,
      <StrictMode>
        <App />
      </StrictMode>,
    );
  } else {
    // Dev server (boot shell) or a 404 document: render from scratch.
    container.innerHTML = "";
    createRoot(container).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  }
}

boot();
