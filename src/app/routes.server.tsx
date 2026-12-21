import { createAppRoutes } from './route-factory';
import type { RoutePages } from './route-factory';
import { ContactPage } from './pages/ContactPage';
import { DoorsPage } from './pages/products/DoorsPage';
import { SkinDoorsPage } from './pages/products/doors/SkinDoorsPage';
import { FlushDoorsPage } from './pages/products/doors/FlushDoorsPage';
import { LacquerDoorsPage } from './pages/products/doors/LacquerDoorsPage';
import { SteelDoorsPage } from './pages/products/doors/SteelDoorsPage';
import { SmartSolutionsPage } from './pages/products/doors/SmartSolutionsPage';
import { PvcDoorsPage } from './pages/products/doors/PvcDoorsPage';
import { LumberVeneerPage } from './pages/products/LumberVeneerPage';
import { FlooringPage } from './pages/products/FlooringPage';
import { FurniturePage } from './pages/products/FurniturePage';
import { CustomPage } from './pages/products/CustomPage';

// Eager page imports for build-time prerendering (no lazy/Suspense on server).
const pages: RoutePages = {
  contact: ContactPage,
  doors: DoorsPage,
  doorSkin: SkinDoorsPage,
  doorFlush: FlushDoorsPage,
  doorLacquer: LacquerDoorsPage,
  doorSteel: SteelDoorsPage,
  doorSmart: SmartSolutionsPage,
  doorPvc: PvcDoorsPage,
  lumberVeneer: LumberVeneerPage,
  flooring: FlooringPage,
  furniture: FurniturePage,
  custom: CustomPage,
};

export const serverRoutes = createAppRoutes(pages, (Component) => <Component />);
