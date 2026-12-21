import { Outlet, useLocation } from "react-router";
import { useEffect } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import '../i18n/index';
import i18n from '../i18n/index';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function Root() {
  useEffect(() => {
    const applyLanguage = (lng: string) => {
      document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lng;
    };
    applyLanguage(i18n.language);
    i18n.on('languageChanged', applyLanguage);
    return () => i18n.off('languageChanged', applyLanguage);
  }, []);

  useEffect(() => {
    const handler = (lng: string) => {
      localStorage.setItem('lang', lng);
    };
    i18n.on('languageChanged', handler);
    return () => i18n.off('languageChanged', handler);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0806]">
      <ScrollToTop />
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}
