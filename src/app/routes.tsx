import { lazy, Suspense } from 'react';
import type { ComponentType } from 'react';
import { createAppRoutes } from './route-factory';
import type { RoutePages } from './route-factory';
import { stripLangPrefix } from './locale';

const lazyPage = (loader: () => Promise<{ default: ComponentType }>) => lazy(loader);

const pages: RoutePages = {
  contact: lazyPage(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))),
  doors: lazyPage(() => import('./pages/products/DoorsPage').then((m) => ({ default: m.DoorsPage }))),
  doorSkin: lazyPage(() => import('./pages/products/doors/SkinDoorsPage').then((m) => ({ default: m.SkinDoorsPage }))),
  doorFlush: lazyPage(() => import('./pages/products/doors/FlushDoorsPage').then((m) => ({ default: m.FlushDoorsPage }))),
  doorLacquer: lazyPage(() => import('./pages/products/doors/LacquerDoorsPage').then((m) => ({ default: m.LacquerDoorsPage }))),
  doorSteel: lazyPage(() => import('./pages/products/doors/SteelDoorsPage').then((m) => ({ default: m.SteelDoorsPage }))),
  doorSmart: lazyPage(() => import('./pages/products/doors/SmartSolutionsPage').then((m) => ({ default: m.SmartSolutionsPage }))),
  doorPvc: lazyPage(() => import('./pages/products/doors/PvcDoorsPage').then((m) => ({ default: m.PvcDoorsPage }))),
  lumberVeneer: lazyPage(() => import('./pages/products/LumberVeneerPage').then((m) => ({ default: m.LumberVeneerPage }))),
  flooring: lazyPage(() => import('./pages/products/FlooringPage').then((m) => ({ default: m.FlooringPage }))),
  furniture: lazyPage(() => import('./pages/products/FurniturePage').then((m) => ({ default: m.FurniturePage }))),
  custom: lazyPage(() => import('./pages/products/CustomPage').then((m) => ({ default: m.CustomPage }))),
};

export const appRoutes = createAppRoutes(pages, (Component, fallback) => (
  <Suspense fallback={fallback}>
    <Component />
  </Suspense>
));

// Matches the lazy page imports above so the initial route chunk can be
// preloaded before hydration (keeps the prerendered HTML on screen).
const routePreloaders: Record<string, () => Promise<unknown>> = {
  '/contact': () => import('./pages/ContactPage'),
  '/products/doors': () => import('./pages/products/DoorsPage'),
  '/products/doors/skin': () => import('./pages/products/doors/SkinDoorsPage'),
  '/products/doors/flush': () => import('./pages/products/doors/FlushDoorsPage'),
  '/products/doors/lacquer': () => import('./pages/products/doors/LacquerDoorsPage'),
  '/products/doors/steel': () => import('./pages/products/doors/SteelDoorsPage'),
  '/products/doors/smart-solutions': () => import('./pages/products/doors/SmartSolutionsPage'),
  '/products/doors/pvc': () => import('./pages/products/doors/PvcDoorsPage'),
  '/products/lumber-veneer': () => import('./pages/products/LumberVeneerPage'),
  '/products/flooring': () => import('./pages/products/FlooringPage'),
  '/products/furniture': () => import('./pages/products/FurniturePage'),
  '/products/custom': () => import('./pages/products/CustomPage'),
};

export async function preloadRoute(pathname: string): Promise<void> {
  const base = stripLangPrefix(pathname).replace(/\/+$/, '') || '/';
  const load = routePreloaders[base];
  if (!load) return;
  try {
    await load();
  } catch {
    // Let the Suspense boundary show the skeleton / error instead.
  }
}
