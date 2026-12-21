import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { Root } from "./Root";
import { Home } from "./pages/Home";
import {
  CatalogPageSkeleton,
  ContactPageSkeleton,
  DoorPageSkeleton,
  GalleryPageSkeleton,
  ListingPageSkeleton,
} from "./components/Skeletons";

const ContactPage      = lazy(() => import("./pages/ContactPage").then(m => ({ default: m.ContactPage })));
const DoorsPage        = lazy(() => import("./pages/products/DoorsPage").then(m => ({ default: m.DoorsPage })));
const SkinDoorsPage    = lazy(() => import("./pages/products/doors/SkinDoorsPage").then(m => ({ default: m.SkinDoorsPage })));
const FlushDoorsPage   = lazy(() => import("./pages/products/doors/FlushDoorsPage").then(m => ({ default: m.FlushDoorsPage })));
const LacquerDoorsPage = lazy(() => import("./pages/products/doors/LacquerDoorsPage").then(m => ({ default: m.LacquerDoorsPage })));
const SteelDoorsPage   = lazy(() => import("./pages/products/doors/SteelDoorsPage").then(m => ({ default: m.SteelDoorsPage })));
const SmartSolutionsPage = lazy(() => import("./pages/products/doors/SmartSolutionsPage").then(m => ({ default: m.SmartSolutionsPage })));
const PvcDoorsPage     = lazy(() => import("./pages/products/doors/PvcDoorsPage").then(m => ({ default: m.PvcDoorsPage })));
const LumberVeneerPage = lazy(() => import("./pages/products/LumberVeneerPage").then(m => ({ default: m.LumberVeneerPage })));
const FlooringPage     = lazy(() => import("./pages/products/FlooringPage").then(m => ({ default: m.FlooringPage })));
const FurniturePage    = lazy(() => import("./pages/products/FurniturePage").then(m => ({ default: m.FurniturePage })));
const CustomPage       = lazy(() => import("./pages/products/CustomPage").then(m => ({ default: m.CustomPage })));

function withSuspense(Component: React.ComponentType, Fallback: React.ComponentType) {
  return (
    <Suspense fallback={<Fallback />}>
      <Component />
    </Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true,                                  Component: Home },
      { path: "contact",                              element: withSuspense(ContactPage, ContactPageSkeleton) },
      { path: "products/doors",                       element: withSuspense(DoorsPage, ListingPageSkeleton) },
      { path: "products/doors/skin",                  element: withSuspense(SkinDoorsPage, DoorPageSkeleton) },
      { path: "products/doors/flush",                 element: withSuspense(FlushDoorsPage, DoorPageSkeleton) },
      { path: "products/doors/lacquer",               element: withSuspense(LacquerDoorsPage, DoorPageSkeleton) },
      { path: "products/doors/steel",                 element: withSuspense(SteelDoorsPage, DoorPageSkeleton) },
      { path: "products/doors/smart-solutions",       element: withSuspense(SmartSolutionsPage, GalleryPageSkeleton) },
      { path: "products/doors/pvc",                   element: withSuspense(PvcDoorsPage, DoorPageSkeleton) },
      { path: "products/doors/folding",               element: <Navigate to="/products/doors/smart-solutions" replace /> },
      { path: "products/lumber-veneer",               element: withSuspense(LumberVeneerPage, GalleryPageSkeleton) },
      { path: "products/flooring",                    element: withSuspense(FlooringPage, CatalogPageSkeleton) },
      { path: "products/furniture",                   element: withSuspense(FurniturePage, GalleryPageSkeleton) },
      { path: "products/custom",                      element: withSuspense(CustomPage, GalleryPageSkeleton) },
    ],
  },
]);
