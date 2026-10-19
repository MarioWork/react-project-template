import { Navigate, RouteObject } from 'react-router';
import { itemRoutes } from './featureRoutes/itemRoutes';
import { BASE_ROUTES_PATHS, defaultRedirectRoute } from './routesUtils';

const routes: RouteObject[] = [
  {
    path: BASE_ROUTES_PATHS.ROOT,
    element: <Navigate to={defaultRedirectRoute} />,
  },
  {
    path: BASE_ROUTES_PATHS.HOME,
    lazy: () => import('@pages/Home/Home.route'),
  },
  ...itemRoutes,
];

export default routes;
