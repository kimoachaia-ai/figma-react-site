import { Outlet, useLocation } from "react-router";
import { useEffect, useLayoutEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { SeoManager } from "./components/SeoManager";
import "../i18n/index";
import i18n from "../i18n/index";
import { langFromPathname } from "./locale";

// Avoids React's SSR warning for useLayoutEffect while still applying language
// and scroll updates before the browser paints on the client.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const frame = requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "instant" });
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.key, location.pathname, location.hash]);

  return null;
}

export function Root() {
  const location = useLocation();
  const lang = langFromPathname(location.pathname);

  useIsomorphicLayoutEffect(() => {
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  return (
    <div className="min-h-screen bg-[#0A0806]">
      <SeoManager />
      <ScrollManager />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
