import { renderToString } from "react-dom/server";
import { StaticRouter, useRoutes } from "react-router";
import { serverRoutes } from "./app/routes.server";
import { getRouteSeo, renderSeoTags } from "./app/seo";
import i18n from "./i18n";

function ServerRoutes() {
  return useRoutes(serverRoutes);
}

/**
 * Renders a full HTML document body for a URL at build time.
 * Used by scripts/prerender.mjs to generate static HTML for every EN/AR route.
 */
export function render(url: string) {
  const seo = getRouteSeo(url);
  if (i18n.language !== seo.lang) i18n.changeLanguage(seo.lang);

  const html = renderToString(
    <StaticRouter location={url}>
      <ServerRoutes />
    </StaticRouter>,
  );

  return {
    html,
    seo,
    head: renderSeoTags(seo),
    lang: seo.lang,
    dir: seo.dir,
    status: seo.status,
  };
}

export { ROUTE_DEFS, getRouteSeo, renderSitemapXml } from "./app/seo";
export { localizePath } from "./app/locale";
