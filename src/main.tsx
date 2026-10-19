import ReactDOM from 'react-dom/client';
import { createHashRouter, RouterProvider } from 'react-router';
import Providers from './application/providers/Providers';
import routes from './application/routes';
import { setupAxios } from './common/api/request.ts';
import './index.css';

const env = import.meta.env;

async function startMockWorker() {
  const projectPath = env.VITE_PROJECT_PATH || '/';
  const { getWorker } = await import('./mocks/browser.ts');

  await getWorker(env.VITE_BASE_API_URL).start({
    serviceWorker: { url: `${projectPath}mockServiceWorker.js` },
  });
}

async function setUpApp() {
  setupAxios(env.VITE_BASE_API_URL);

  const useMocks = env.VITE_USE_MOCKS === 'true';
  // Under Playwright the test brings its own mock worker, and two mock layers would race on one request.
  const isPlaywright = env.VITE_PLAYWRIGHT === 'true';

  if (useMocks && !isPlaywright) {
    await startMockWorker();
  }
}

// Kept here: outside this file, HMR rebuilds it on every update and the app refetches everything.
const getRouter = () => createHashRouter(routes);

const root = ReactDOM.createRoot(document.getElementById('root')!);

setUpApp().then(() =>
  root.render(
    <Providers>
      <RouterProvider router={getRouter()} />
    </Providers>,
  ),
);
