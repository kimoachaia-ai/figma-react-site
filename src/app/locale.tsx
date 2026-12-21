import { useCallback } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import type { LinkProps, NavigateOptions, To } from 'react-router';

export type Lang = 'en' | 'ar';

/** True when the pathname lives under the Arabic `/ar` prefix. */
export function langFromPathname(pathname: string): Lang {
  return pathname === '/ar' || pathname.startsWith('/ar/') ? 'ar' : 'en';
}

/** Removes the `/ar` prefix, returning the language-neutral route path. */
export function stripLangPrefix(pathname: string): string {
  if (pathname === '/ar') return '/';
  if (pathname.startsWith('/ar/')) return pathname.slice(3) || '/';
  return pathname || '/';
}

/**
 * Canonical route paths end with a trailing slash (except the English home
 * page `/`). Cloudflare Pages serves folder index.html files at trailing-slash
 * URLs and 308-redirects the non-slash variant, so links, canonicals, hreflang
 * and the sitemap all use this single canonical form to avoid redirect hops.
 */
export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const withLeading = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const collapsed = withLeading.replace(/\/{2,}/g, '/');
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

/**
 * Prefixes a language-neutral absolute path for the given language and applies
 * the canonical trailing slash. Query strings and hashes are preserved:
 * `/contact?a=1` → `/ar/contact/?a=1`. External URLs and bare hashes are
 * untouched. Already-localized paths are re-localized idempotently.
 */
export function localizePath(to: string, lang: Lang): string {
  if (!to.startsWith('/') || to.startsWith('//')) return to;
  const match = to.match(/^([^?#]*)(.*)$/);
  const rawPath = match?.[1] || '/';
  const rest = match?.[2] ?? '';
  const base = stripLangPrefix(rawPath);
  if (lang === 'ar') {
    const arPath = base === '/' ? '/ar' : `/ar${base.startsWith('/') ? base : `/${base}`}`;
    return normalizeRoutePath(arPath) + rest;
  }
  return normalizeRoutePath(base) + rest;
}

/** Builds the path to the same page in the other language, keeping query + hash. */
export function alternateLanguagePath(
  pathname: string,
  search: string,
  hash: string,
  target: Lang,
): string {
  const base = stripLangPrefix(pathname);
  return `${localizePath(base || '/', target)}${search}${hash}`;
}

export function useLang(): Lang {
  const { pathname } = useLocation();
  return langFromPathname(pathname);
}

/** Drop-in replacement for react-router's `Link` that stays within the active language. */
export function LocalizedLink({ to, ...rest }: LinkProps): ReactNode {
  const lang = useLang();
  return <Link to={typeof to === 'string' ? localizePath(to, lang) : to} {...rest} />;
}

/** Localized version of `useNavigate()`. */
export function useLocalizedNavigate() {
  const navigate = useNavigate();
  const lang = useLang();
  return useCallback(
    (to: To, options?: NavigateOptions) => {
      navigate(typeof to === 'string' ? localizePath(to, lang) : to, options);
    },
    [navigate, lang],
  );
}
