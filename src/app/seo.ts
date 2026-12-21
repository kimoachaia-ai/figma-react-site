import { langFromPathname, localizePath, stripLangPrefix } from './locale';
import type { Lang } from './locale';

export const SITE_URL = 'https://achaiawood.com';
export const SITE_NAME = 'Achaia Wood';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = '1200';
export const OG_IMAGE_HEIGHT = '630';

interface LocalizedCopy {
  /** Short breadcrumb label, e.g. "Flush Doors". */
  label: string;
  /** Document title (without the brand suffix rule — include brand where useful). */
  title: string;
  /** Meta description, ~140–160 characters. */
  description: string;
}

export interface RouteDefinition {
  /** Language-neutral path, e.g. "/products/doors/flush". */
  path: string;
  /** Parent route path used for breadcrumbs (omit for home). */
  parent?: string;
  changeFrequency: string;
  priority: number;
  en: LocalizedCopy;
  ar: LocalizedCopy;
}

/**
 * Single source of truth for every indexable page and its metadata in both
 * languages. Used by the SSR bundle (prerendered HTML head), the client-side
 * SeoManager (SPA navigation) and the sitemap generator.
 */
export const ROUTE_DEFS: RouteDefinition[] = [
  {
    path: '/',
    changeFrequency: 'weekly',
    priority: 1.0,
    en: {
      label: 'Home',
      title: 'Achaia Wood | Doors, Flooring & Wood Supply in Egypt',
      description:
        "Egypt's trusted wood trading and manufacturing company since 1950. Premium doors, laminate flooring, lumber, veneer and custom furniture for homes and projects.",
    },
    ar: {
      label: 'الرئيسية',
      title: 'أشعيا وود | أبواب وأرضيات وأخشاب في مصر منذ 1950',
      description:
        'أولاد أنطوان يوسف أشعيا — من أعرق شركات تجارة وتصنيع الأخشاب في مصر منذ 1950. أبواب فاخرة، أرضيات لامينيت، أخشاب وقشرة وأثاث مخصص.',
    },
  },
  {
    path: '/products/doors',
    parent: '/',
    changeFrequency: 'monthly',
    priority: 0.9,
    en: {
      label: 'Doors',
      title: 'Wooden & Steel Doors in Egypt | Achaia Wood',
      description:
        "Explore Achaia Wood's full door collection: flush, lacquer, skin, PVC, Turkish steel and smart sliding or folding door systems, made to custom sizes.",
    },
    ar: {
      label: 'الأبواب',
      title: 'أبواب خشب وحديد في مصر | أشعيا وود',
      description:
        'استكشف مجموعة أبواب أشعيا وود: أبواب قشرة، لاكيه، مجلدة، PVC، أبواب حديد تركي وحلول أبواب ذكية — بمقاسات مخصصة.',
    },
  },
  {
    path: '/products/doors/flush',
    parent: '/products/doors',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Flush Doors',
      title: 'Flush Doors — Red Oak & Walnut Veneer | Achaia Wood',
      description:
        'Clean-lined flush doors in natural red oak and walnut veneer, available in any custom size and compatible with standard frames. Request a quote from Achaia Wood.',
    },
    ar: {
      label: 'أبواب قشرة',
      title: 'أبواب قشرة أوك وجوز طبيعي | أشعيا وود',
      description:
        'أبواب مستوية بقشرة أوك أحمر أو جوز أمريكي طبيعية، متوفرة بأي مقاس مخصص ومتوافقة مع الإطارات القياسية. اطلب عرض سعر من أشعيا وود.',
    },
  },
  {
    path: '/products/doors/lacquer',
    parent: '/products/doors',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Lacquer Doors',
      title: 'Lacquer Doors — Gloss & Matte Finishes | Achaia Wood',
      description:
        'High-gloss and matte lacquer interior doors in a wide palette of contemporary colours, crafted to order in custom sizes by Achaia Wood in Egypt.',
    },
    ar: {
      label: 'أبواب لاكيه',
      title: 'أبواب لاكيه لامعة ومطفية | أشعيا وود',
      description:
        'أبواب داخلية لاكيه عالية اللمعان ومطفية بتشكيلة ألوان عصرية، تُصنع حسب الطلب بمقاسات مخصصة من أشعيا وود في مصر.',
    },
  },
  {
    path: '/products/doors/skin',
    parent: '/products/doors',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Skin Doors',
      title: 'Skin Doors — Lightweight HDF Interior Doors | Achaia Wood',
      description:
        'Affordable, lightweight skin doors with a durable HDF skin over a honeycomb core — a practical choice for high-traffic interiors. Custom sizes available.',
    },
    ar: {
      label: 'أبواب مجلدة',
      title: 'أبواب مجلدة خفيفة الوزن HDF | أشعيا وود',
      description:
        'أبواب مجلدة اقتصادية وخفيفة الوزن بسطح HDF متين وقلب قرص عسل — خيار عملي للمساحات كثيرة الاستخدام، بمقاسات مخصصة.',
    },
  },
  {
    path: '/products/doors/steel',
    parent: '/products/doors',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Turkish Steel Doors',
      title: 'Turkish Steel Doors — Insulated & Secure | Achaia Wood',
      description:
        'Heavy-duty Turkish steel entrance doors with insulated cores and multi-point locking systems, imported to Egypt for exterior security and style.',
    },
    ar: {
      label: 'أبواب مصفحة',
      title: 'أبواب حديد تركي مصفحة ومعزولة | أشعيا وود',
      description:
        'أبواب مداخل حديدية تركية ثقيلة بقلب معزول وأقفال متعددة النقاط، مستوردة إلى مصر للأمان الخارجي والأناقة.',
    },
  },
  {
    path: '/products/doors/smart-solutions',
    parent: '/products/doors',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Smart Solutions',
      title: 'Smart Door Solutions — Folding, Sliding & Hidden | Achaia Wood',
      description:
        'Custom-engineered folding, sliding, hidden, pocket and barn door systems, manufactured to your dimensions and finish at our own factory in Egypt.',
    },
    ar: {
      label: 'الحلول الذكية',
      title: 'حلول أبواب ذكية — طي وإزاحة ومخفية | أشعيا وود',
      description:
        'أنظمة أبواب قابلة للطي والإزاحة ومخفية وجيب ونمط حظيرة، تُهندس وتُصنع بمقاسات وتشطيبات مخصصة في مصنعنا بمصر.',
    },
  },
  {
    path: '/products/doors/pvc',
    parent: '/products/doors',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'PVC Doors',
      title: 'PVC Doors — Moisture-Resistant Interior Doors | Achaia Wood',
      description:
        'Durable, low-maintenance PVC doors for bathrooms, kitchens and humid spaces, available in a range of colours and sizes from Achaia Wood in Egypt.',
    },
    ar: {
      label: 'أبواب PVC',
      title: 'أبواب PVC مقاومة للرطوبة | أشعيا وود',
      description:
        'أبواب PVC متينة وسهلة الصيانة للحمامات والمطابخ والمساحات الرطبة، متوفرة بألوان ومقاسات متعددة من أشعيا وود في مصر.',
    },
  },
  {
    path: '/products/flooring',
    parent: '/',
    changeFrequency: 'monthly',
    priority: 0.9,
    en: {
      label: 'Laminate Flooring',
      title: 'Laminate Flooring — AGT, TerraClick & VarioClick | Achaia Wood',
      description:
        'Authorized distributor of AGT, TerraClick and VarioClick Turkish laminate flooring in Egypt. Browse colours, thicknesses and AC ratings, and request pricing.',
    },
    ar: {
      label: 'الأرضيات الخشبية',
      title: 'أرضيات HDF تركية — AGT وTerraClick وVarioClick | أشعيا وود',
      description:
        'موزع معتمد لأرضيات AGT وTerraClick وVarioClick التركية في مصر. تصفح الألوان والسماكات ومقاومة الخدش واطلب التسعير.',
    },
  },
  {
    path: '/products/lumber-veneer',
    parent: '/',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Lumber & Veneer',
      title: 'Lumber, MDF, HDF & Wood Veneer Supply | Achaia Wood',
      description:
        'Solid lumber, MDF and HDF boards, particle board, natural and engineered veneer, and edge banding for manufacturers, contractors and craftsmen in Egypt.',
    },
    ar: {
      label: 'الأخشاب والقشرة',
      title: 'توريد أخشاب وMDF وHDF وقشرة طبيعية | أشعيا وود',
      description:
        'أخشاب صلبة وألواح MDF وHDF وألواح حبيبية وقشرة طبيعية وصناعية وشرائط حافة للمصنعين والمقاولين والحرفيين في مصر.',
    },
  },
  {
    path: '/products/furniture',
    parent: '/',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Furniture',
      title: 'Custom Furniture — Kitchens, Wardrobes & Units | Achaia Wood',
      description:
        'Quality furniture crafted to complement our wood and flooring collections — fitted kitchens, dressing rooms, cabinets, TV units and cladding for any space.',
    },
    ar: {
      label: 'الأثاث',
      title: 'أثاث مخصص — مطابخ وغرف ملابس وخزائن | أشعيا وود',
      description:
        'أثاث عالي الجودة مصنوع ليتناسق مع مجموعات الأخشاب والأرضيات: مطابخ متكاملة، غرف ملابس، خزائن، وحدات تلفزيون وكلادينج.',
    },
  },
  {
    path: '/products/custom',
    parent: '/',
    changeFrequency: 'monthly',
    priority: 0.8,
    en: {
      label: 'Custom Manufacturing',
      title: 'Custom Wood Manufacturing — Our Factory | Achaia Wood',
      description:
        'Our own factory produces made-to-order doors, panels and furniture to your exact dimensions, finishes and quantities — from single pieces to bulk orders.',
    },
    ar: {
      label: 'التصنيع المخصص',
      title: 'تصنيع خشبي مخصص — مصنعنا | أشعيا وود',
      description:
        'مصنعنا الخاص ينتج أبواباً وألواحاً وأثاثاً حسب الطلب بمقاسات وتشطيبات وكميات دقيقة — من قطعة واحدة إلى طلبات الجملة.',
    },
  },
  {
    path: '/contact',
    parent: '/',
    changeFrequency: 'yearly',
    priority: 0.7,
    en: {
      label: 'Contact',
      title: 'Contact Achaia Wood — Request a Quote | Egypt',
      description:
        'Request a quote for doors, laminate flooring, lumber, veneer or custom furniture. Call +20 1271242220 or send us a message — we reply in English or Arabic.',
    },
    ar: {
      label: 'اتصل بنا',
      title: 'تواصل مع أشعيا وود — اطلب عرض سعر | مصر',
      description:
        'اطلب عرض سعر للأبواب أو الأرضيات أو الأخشاب أو الأثاث المخصص. اتصل على 01271242220 أو أرسل رسالتك — نرد بالعربية أو الإنجليزية.',
    },
  },
];

const DEFS_BY_PATH = new Map(ROUTE_DEFS.map((def) => [def.path, def]));

const NOT_FOUND_COPY: Record<Lang, LocalizedCopy> = {
  en: {
    label: 'Page Not Found',
    title: 'Page Not Found | Achaia Wood',
    description: 'The page you are looking for could not be found. Explore Achaia Wood doors, flooring, lumber, furniture and custom manufacturing.',
  },
  ar: {
    label: 'الصفحة غير موجودة',
    title: 'الصفحة غير موجودة | أشعيا وود',
    description: 'الصفحة التي تبحث عنها غير موجودة. تصفح أبواب وأرضيات وأخشاب وأثاث أشعيا وود والتصنيع المخصص.',
  },
};

export interface BreadcrumbEntry {
  name: string;
  path: string;
}

export interface RouteSeo {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  /** Localized pathname for this page, e.g. "/ar/contact". Null for 404. */
  path: string | null;
  /** Language-neutral path, e.g. "/contact". Null for 404. */
  basePath: string | null;
  status: 200 | 404;
  title: string;
  description: string;
  canonical: string | null;
  alternates: { en: string; ar: string; xDefault: string } | null;
  robots: string;
  ogLocale: string;
  ogLocaleAlternate: string;
  breadcrumbs: BreadcrumbEntry[] | null;
  changeFrequency: string;
  priority: number;
}

function cleanPath(input: string): string {
  const pathname = (input.split(/[?#]/)[0] || '/').replace(/\/{2,}/g, '/');
  if (pathname.length > 1) return pathname.replace(/\/+$/, '');
  return pathname;
}

/** Resolves pathname (localized or neutral) to full SEO metadata for that page. */
export function getRouteSeo(input: string): RouteSeo {
  const pathname = cleanPath(input);
  const lang = langFromPathname(pathname);
  const basePath = stripLangPrefix(pathname).replace(/\/+$/, '') || '/';
  const def = DEFS_BY_PATH.get(basePath);
  const copy = def ? def[lang] : NOT_FOUND_COPY[lang];
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const ogLocale = lang === 'ar' ? 'ar_EG' : 'en_US';
  const ogLocaleAlternate = lang === 'ar' ? 'en_US' : 'ar_EG';

  if (!def) {
    return {
      lang,
      dir,
      path: null,
      basePath: null,
      status: 404,
      title: copy.title,
      description: copy.description,
      canonical: null,
      alternates: null,
      robots: 'noindex, follow',
      ogLocale,
      ogLocaleAlternate,
      breadcrumbs: null,
      changeFrequency: 'yearly',
      priority: 0,
    };
  }

  const localizedPath = localizePath(def.path, lang);
  const enPath = localizePath(def.path, 'en');
  const arPath = localizePath(def.path, 'ar');
  const absolute = (p: string) => `${SITE_URL}${p}`;

  // Breadcrumbs: Home > parent (if any) > current page.
  const breadcrumbs: BreadcrumbEntry[] = [];
  if (def.path !== '/') {
    const homeDef = DEFS_BY_PATH.get('/')!;
    breadcrumbs.push({ name: homeDef[lang].label, path: localizePath('/', lang) });
    if (def.parent && def.parent !== '/') {
      const parentDef = DEFS_BY_PATH.get(def.parent);
      if (parentDef) {
        breadcrumbs.push({ name: parentDef[lang].label, path: localizePath(parentDef.path, lang) });
      }
    }
    breadcrumbs.push({ name: def[lang].label, path: localizedPath });
  }

  return {
    lang,
    dir,
    path: localizedPath,
    basePath: def.path,
    status: 200,
    title: copy.title,
    description: copy.description,
    canonical: absolute(localizedPath),
    alternates: {
      en: absolute(enPath),
      ar: absolute(arPath),
      xDefault: absolute(enPath),
    },
    robots: 'index, follow',
    ogLocale,
    ogLocaleAlternate,
    breadcrumbs: breadcrumbs.length ? breadcrumbs : null,
    changeFrequency: def.changeFrequency,
    priority: def.priority,
  };
}

export interface SitemapEntry {
  loc: string;
  en: string;
  ar: string;
  changeFrequency: string;
  priority: number;
}

/** Every indexable URL (both languages) with its alternates, in sitemap order. */
export function getSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [];
  for (const def of ROUTE_DEFS) {
    const en = `${SITE_URL}${localizePath(def.path, 'en')}`;
    const ar = `${SITE_URL}${localizePath(def.path, 'ar')}`;
    entries.push({ loc: en, en, ar, changeFrequency: def.changeFrequency, priority: def.priority });
    entries.push({ loc: ar, en, ar, changeFrequency: def.changeFrequency, priority: def.priority });
  }
  return entries;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Per-page structured data: WebPage metadata plus (on inner pages) the
 * BreadcrumbList. Returns null for 404 documents (noindex).
 */
export function routeJsonLd(seo: RouteSeo): string | null {
  if (seo.status !== 200 || !seo.canonical || !seo.path) return null;

  const webpageId = `${seo.canonical}#webpage`;
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': webpageId,
      url: seo.canonical,
      name: seo.title,
      description: seo.description,
      inLanguage: seo.lang,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#business` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE_URL,
        width: Number(OG_IMAGE_WIDTH),
        height: Number(OG_IMAGE_HEIGHT),
      },
    },
  ];

  if (seo.breadcrumbs && seo.breadcrumbs.length > 0) {
    const breadcrumbId = `${seo.canonical}#breadcrumb`;
    graph[0].breadcrumb = { '@id': breadcrumbId };
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: seo.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path}`,
      })),
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll(
    '<',
    '\\u003c',
  );
}

/** Complete head SEO block (title, meta, canonical, hreflang, Open Graph, JSON-LD). */
export function renderSeoTags(seo: RouteSeo): string {
  const t = escapeHtml(seo.title);
  const d = escapeHtml(seo.description);
  const lines: string[] = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`,
  ];

  if (seo.canonical) {
    lines.push(`<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`);
  }
  if (seo.alternates) {
    lines.push(`<link rel="alternate" hreflang="en" href="${escapeHtml(seo.alternates.en)}" />`);
    lines.push(`<link rel="alternate" hreflang="ar" href="${escapeHtml(seo.alternates.ar)}" />`);
    lines.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(seo.alternates.xDefault)}" />`);
  }

  lines.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:url" content="${escapeHtml(seo.canonical ?? `${SITE_URL}/`)}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${OG_IMAGE_URL}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${seo.ogLocaleAlternate}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE_URL}" />`,
  );

  const jsonLd = routeJsonLd(seo);
  if (jsonLd) {
    lines.push(`<script type="application/ld+json" id="route-jsonld">${jsonLd}</script>`);
  }

  return lines.join('\n    ');
}

/** XML sitemap with hreflang alternates for every indexable URL. */
export function renderSitemapXml(lastModified: string): string {
  const entries = getSitemapEntries();
  const urls = entries
    .map((entry) =>
      [
        '  <url>',
        `    <loc>${escapeHtml(entry.loc)}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(entry.en)}" />`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${escapeHtml(entry.ar)}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(entry.en)}" />`,
        `    <lastmod>${lastModified}</lastmod>`,
        `    <changefreq>${entry.changeFrequency}</changefreq>`,
        `    <priority>${entry.priority.toFixed(1)}</priority>`,
        '  </url>',
      ].join('\n'),
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
}
