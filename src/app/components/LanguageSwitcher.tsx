import { Link, useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { alternateLanguagePath, localizePath } from '../locale';
import { getRouteSeo } from '../seo';

export function LanguageSwitcher({ onSwitch }: { onSwitch?: () => void }) {
  const { i18n } = useTranslation();
  const { pathname, search, hash } = useLocation();
  const isAr = i18n.language === 'ar';
  const target = isAr ? 'en' : 'ar';
  // On 404 pages there is no equivalent page in the other language, so point
  // to that language's home page instead of a non-existent translated URL.
  const isKnownRoute = getRouteSeo(pathname).status === 200;
  const href = isKnownRoute
    ? alternateLanguagePath(pathname, search, hash, target)
    : localizePath('/', target);
  const label = isAr ? 'Switch to English' : 'التبديل إلى العربية';

  return (
    <Link
      to={href}
      hrefLang={target}
      lang={target}
      onClick={onSwitch}
      aria-label={label}
      title={label}
      className="flex items-center gap-1.5 bg-[#1A120F] border border-[#C4A57B]/25 hover:border-[#C4A57B]/60 rounded-full px-3 py-1.5 transition-all duration-200 group"
    >
      <span className={`text-xs font-medium transition-colors duration-200 ${!isAr ? 'text-[#C4A57B]' : 'text-[#8B7355]'}`}>EN</span>
      <span className="text-[#C4A57B]/30 text-xs">|</span>
      <span className={`text-xs font-medium transition-colors duration-200 ${isAr ? 'text-[#C4A57B]' : 'text-[#8B7355]'}`}>ع</span>
    </Link>
  );
}
