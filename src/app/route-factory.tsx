import type { ComponentType, ReactNode } from 'react';
import type { RouteObject } from 'react-router';
import { Navigate } from 'react-router';
import { Root } from './Root';
import { Home } from './pages/Home';
import { NotFoundPage } from './pages/NotFoundPage';
import {
  CatalogPageSkeleton,
  ContactPageSkeleton,
  DoorPageSkeleton,
  GalleryPageSkeleton,
  ListingPageSkeleton,
} from './components/Skeletons';
import { localizePath } from './locale';
import type { Lang } from './locale';

export interface RoutePages {
  contact: ComponentType;
  doors: ComponentType;
  doorSkin: ComponentType;
  doorFlush: ComponentType;
  doorLacquer: ComponentType;
  doorSteel: ComponentType;
  doorSmart: ComponentType;
  doorPvc: ComponentType;
  lumberVeneer: ComponentType;
  flooring: ComponentType;
  furniture: ComponentType;
  custom: ComponentType;
}

export type WrapPage = (Component: ComponentType, fallback: ReactNode) => ReactNode;

/**
 * Builds the EN (/) and AR (/ar) route trees. The client passes lazy page
 * components wrapped in Suspense + skeletons; the prerenderer passes eager
 * imports so renderToString can emit complete HTML for every route.
 */
export function createAppRoutes(pages: RoutePages, wrap: WrapPage): RouteObject[] {
  const page = (Component: ComponentType, fallback: ReactNode) => wrap(Component, fallback);

  const children = (lang: Lang): RouteObject[] => [
    { index: true, element: <Home /> },
    { path: 'contact', element: page(pages.contact, <ContactPageSkeleton />) },
    { path: 'products/doors', element: page(pages.doors, <ListingPageSkeleton />) },
    { path: 'products/doors/skin', element: page(pages.doorSkin, <DoorPageSkeleton />) },
    { path: 'products/doors/flush', element: page(pages.doorFlush, <DoorPageSkeleton />) },
    { path: 'products/doors/lacquer', element: page(pages.doorLacquer, <DoorPageSkeleton />) },
    { path: 'products/doors/steel', element: page(pages.doorSteel, <DoorPageSkeleton />) },
    { path: 'products/doors/smart-solutions', element: page(pages.doorSmart, <GalleryPageSkeleton />) },
    { path: 'products/doors/pvc', element: page(pages.doorPvc, <DoorPageSkeleton />) },
    {
      path: 'products/doors/folding',
      element: <Navigate to={localizePath('/products/doors/smart-solutions', lang)} replace />,
    },
    { path: 'products/lumber-veneer', element: page(pages.lumberVeneer, <GalleryPageSkeleton />) },
    { path: 'products/flooring', element: page(pages.flooring, <CatalogPageSkeleton />) },
    { path: 'products/furniture', element: page(pages.furniture, <GalleryPageSkeleton />) },
    { path: 'products/custom', element: page(pages.custom, <GalleryPageSkeleton />) },
    { path: '*', element: <NotFoundPage /> },
  ];

  return [
    { path: '/', Component: Root, children: children('en') },
    { path: '/ar', Component: Root, children: children('ar') },
  ];
}
