import { useEffect, useMemo } from 'react';
import { useLocation } from 'react-router';
import { routeJsonLd, getRouteSeo } from '../seo';

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertAlternate(hreflang: string, href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${hreflang}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = 'alternate';
    link.setAttribute('hreflang', hreflang);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

/**
 * Keeps <head> metadata in sync during client-side navigation. Initial page
 * loads already receive the same tags from the prerendered HTML, so this only
 * matters for SPA transitions (including switching between EN and AR).
 */
export function SeoManager() {
  const { pathname } = useLocation();
  const seo = useMemo(() => getRouteSeo(pathname), [pathname]);

  useEffect(() => {
    document.title = seo.title;

    upsertMeta('name', 'description', seo.description);
    upsertMeta('name', 'robots', seo.robots);

    // Canonical
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (seo.canonical) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', seo.canonical);
    } else {
      canonical?.remove();
    }

    // hreflang alternates
    if (seo.alternates) {
      upsertAlternate('en', seo.alternates.en);
      upsertAlternate('ar', seo.alternates.ar);
      upsertAlternate('x-default', seo.alternates.xDefault);
    } else {
      document.head
        .querySelectorAll('link[rel="alternate"][hreflang]')
        .forEach((el) => el.remove());
    }

    // Open Graph + Twitter
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonical ?? `${window.location.origin}${pathname}`);
    upsertMeta('property', 'og:locale', seo.ogLocale);
    upsertMeta('property', 'og:locale:alternate', seo.ogLocaleAlternate);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);

    // Per-page structured data (WebPage + breadcrumbs)
    const jsonLd = routeJsonLd(seo);
    let script = document.getElementById('route-jsonld') as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.id = 'route-jsonld';
        document.head.appendChild(script);
      }
      script.textContent = jsonLd;
    } else {
      script?.remove();
    }
  }, [seo, pathname]);

  return null;
}
