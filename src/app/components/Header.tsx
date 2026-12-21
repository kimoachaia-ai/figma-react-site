import { Menu, X, Phone, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SmartImage } from "./SmartImage";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LocalizedLink } from "../locale";

const doorSubLinks = [
  { labelKey: "nav.flushDoors", to: "/products/doors/flush" },
  { labelKey: "nav.lacquerDoors", to: "/products/doors/lacquer" },
  { labelKey: "nav.skinDoors", to: "/products/doors/skin" },
  { labelKey: "nav.steelDoors", to: "/products/doors/steel" },
  { labelKey: "nav.pvcDoors", to: "/products/doors/pvc" },
  { labelKey: "nav.smartSolutions", to: "/products/doors/smart-solutions" },
];

const productLinks = [
  { labelKey: "nav.doors", to: "/products/doors", sub: doorSubLinks },
  { labelKey: "nav.flooring", to: "/products/flooring" },
  { labelKey: "nav.lumber", to: "/products/lumber-veneer" },
  { labelKey: "nav.furniture", to: "/products/furniture" },
  { labelKey: "nav.custom", to: "/products/custom" },
];

export function Header() {
  const { t } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileDoorsOpen, setMobileDoorsOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileProductsOpen(false);
    setMobileDoorsOpen(false);
  };

  const closeDesktopMenu = () => {
    setProductsOpen(false);
    setDoorsOpen(false);
  };

  const navLinkClass =
    "text-[#D4C5B0] hover:text-[#C4A57B] transition-colors text-[15px] tracking-wide";

  return (
    <header className="bg-[#0A0806]/95 backdrop-blur-md border-b border-[#C4A57B]/15 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <LocalizedLink
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-3"
            aria-label="Achaia Wood — Home"
          >
            <SmartImage
              id="brand/logo"
              alt="Achaia Wood Logo"
              wrapperClassName="h-16 w-16 shrink-0 bg-transparent"
              fit="contain"
              sizes="64px"
              priority
            />
            <div className="text-[#C4A57B]">
              <h3 className="text-2xl tracking-tight leading-none" style={{ fontFamily: "Cormorant, Cairo, serif", fontWeight: 700 }}>
                Achaia Wood
              </h3>
              <p className="text-[10px] text-[#8B7355] tracking-[0.2em] uppercase mt-0.5">Est. 1950 — Egypt</p>
            </div>
          </LocalizedLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10" aria-label="Main navigation">
            <LocalizedLink to="/" className={navLinkClass}>{t('nav.home')}</LocalizedLink>
            <LocalizedLink to="/#about" className={navLinkClass}>{t('nav.about')}</LocalizedLink>

            {/* Products dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={closeDesktopMenu}
            >
              <LocalizedLink
                to="/#services"
                className={`${navLinkClass} flex items-center gap-1`}
                aria-haspopup="true"
                aria-expanded={productsOpen}
                onClick={closeDesktopMenu}
              >
                {t('nav.products')}
                <ChevronDown className={`size-4 transition-transform duration-200 ${productsOpen ? "rotate-180" : ""}`} />
              </LocalizedLink>

              {productsOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-64">
                  <div className="bg-[#1A120F] border border-[#C4A57B]/20 rounded-2xl py-2 shadow-2xl shadow-black/40">
                    {productLinks.map((p) =>
                      p.sub ? (
                        /* Doors — hover reveals flyout */
                        <div
                          key={p.to}
                          className="relative"
                          onMouseEnter={() => setDoorsOpen(true)}
                          onMouseLeave={() => setDoorsOpen(false)}
                        >
                          <div className="flex items-center justify-between px-5 py-3 text-[#8B7355] hover:text-[#C4A57B] hover:bg-[#C4A57B]/5 transition-colors text-sm cursor-default">
                            <LocalizedLink to={p.to} className="flex-1" onClick={closeDesktopMenu}>
                              {t(p.labelKey)}
                            </LocalizedLink>
                            <ChevronRight className="size-3.5 flex-shrink-0 rtl:rotate-180" />
                          </div>

                          {doorsOpen && (
                            <div className="absolute left-full top-0 pl-2 w-52 rtl:left-auto rtl:right-full rtl:pl-0 rtl:pr-2">
                              <div className="bg-[#1A120F] border border-[#C4A57B]/20 rounded-2xl py-2 shadow-2xl shadow-black/40">
                                {p.sub.map((s) => (
                                  <LocalizedLink
                                    key={s.to}
                                    to={s.to}
                                    onClick={closeDesktopMenu}
                                    className="block px-5 py-2.5 text-[#8B7355] hover:text-[#C4A57B] hover:bg-[#C4A57B]/5 transition-colors text-sm"
                                  >
                                    {t(s.labelKey)}
                                  </LocalizedLink>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <LocalizedLink
                          key={p.to}
                          to={p.to}
                          onClick={closeDesktopMenu}
                          className="block px-5 py-3 text-[#8B7355] hover:text-[#C4A57B] hover:bg-[#C4A57B]/5 transition-colors text-sm"
                        >
                          {t(p.labelKey)}
                        </LocalizedLink>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            <LocalizedLink to="/contact" className={navLinkClass}>{t('nav.contact')}</LocalizedLink>
            <LanguageSwitcher />
          </nav>

          {/* CTA Button & Mobile Menu toggle */}
          <div className="flex items-center gap-4">
            <LocalizedLink
              to="/contact"
              className="hidden md:flex items-center gap-2 bg-[#C4A57B] text-[#0A0806] px-7 py-3.5 rounded-full hover:bg-[#D4C5B0] transition-all shadow-lg hover:shadow-[#C4A57B]/20 hover:-translate-y-0.5 duration-300 text-[15px] font-medium"
            >
              <Phone className="size-4" />
              <span>{t('common.get_quote')}</span>
            </LocalizedLink>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#C4A57B]"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="lg:hidden py-8 border-t border-[#C4A57B]/15" aria-label="Mobile navigation">
            <div className="flex flex-col gap-5">
              {/* Language Switcher at top of mobile menu */}
              <div className="pb-2 border-b border-[#C4A57B]/15">
                <LanguageSwitcher onSwitch={closeMobileMenu} />
              </div>

              <LocalizedLink to="/" onClick={closeMobileMenu} className="text-[#D4C5B0] hover:text-[#C4A57B] transition-colors py-2 text-lg text-start">
                {t('nav.home')}
              </LocalizedLink>
              <LocalizedLink to="/#about" onClick={closeMobileMenu} className="text-[#D4C5B0] hover:text-[#C4A57B] transition-colors py-2 text-lg text-start">
                {t('nav.about')}
              </LocalizedLink>

              {/* Mobile Products — expandable */}
              <div>
                <button
                  type="button"
                  className="flex items-center justify-between w-full text-[#D4C5B0] hover:text-[#C4A57B] transition-colors py-2 text-lg"
                  onClick={() => setMobileProductsOpen((v) => !v)}
                  aria-expanded={mobileProductsOpen}
                >
                  <span>{t('nav.products')}</span>
                  <ChevronDown className={`size-5 transition-transform duration-200 ${mobileProductsOpen ? "rotate-180" : ""}`} />
                </button>

                {mobileProductsOpen && (
                  <div className="flex flex-col gap-1 mt-2 ps-4 border-s border-[#C4A57B]/20">
                    {/* Doors — expandable sub-section */}
                    <div>
                      <button
                        type="button"
                        className="flex items-center justify-between w-full text-[#8B7355] hover:text-[#C4A57B] transition-colors py-2 text-base"
                        onClick={() => setMobileDoorsOpen((v) => !v)}
                        aria-expanded={mobileDoorsOpen}
                      >
                        <span>{t('nav.doors')}</span>
                        <ChevronDown className={`size-4 transition-transform duration-200 ${mobileDoorsOpen ? "rotate-180" : ""}`} />
                      </button>

                      {mobileDoorsOpen && (
                        <div className="flex flex-col gap-1 ps-4 border-s border-[#C4A57B]/10 mb-1">
                          <LocalizedLink
                            to="/products/doors"
                            onClick={closeMobileMenu}
                            className="text-[#8B7355]/70 hover:text-[#C4A57B] transition-colors py-1.5 text-sm"
                          >
                            {t('nav.allDoors')}
                          </LocalizedLink>
                          {doorSubLinks.map((s) => (
                            <LocalizedLink
                              key={s.to}
                              to={s.to}
                              onClick={closeMobileMenu}
                              className="text-[#8B7355]/70 hover:text-[#C4A57B] transition-colors py-1.5 text-sm"
                            >
                              {t(s.labelKey)}
                            </LocalizedLink>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Other product links */}
                    {productLinks.filter((p) => !p.sub).map((p) => (
                      <LocalizedLink
                        key={p.to}
                        to={p.to}
                        onClick={closeMobileMenu}
                        className="text-[#8B7355] hover:text-[#C4A57B] transition-colors py-2 text-base"
                      >
                        {t(p.labelKey)}
                      </LocalizedLink>
                    ))}
                  </div>
                )}
              </div>

              <LocalizedLink to="/contact" onClick={closeMobileMenu} className="text-[#D4C5B0] hover:text-[#C4A57B] transition-colors py-2 text-lg">
                {t('nav.contact')}
              </LocalizedLink>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
