import axios from 'axios';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import routes from './application/routes';
import './index.css';

const env = import.meta.env;
const projectPath = env.VITE_PROJECT_PATH || '/';

async function startMockWorker() {
  const { getWorker } = await import('./mocks/browser.ts');

  await getWorker(env.VITE_BASE_API_URL).start({
    serviceWorker: { url: `${projectPath}mockServiceWorker.js` },
  });
}

async function setUpApp() {
  axios.defaults.baseURL = env.VITE_BASE_API_URL;

  const useMocks = env.VITE_USE_MOCKS === 'true';
  // Under Playwright the test brings its own mock worker, and two mock layers would race on one request.
  const isPlaywright = env.VITE_PLAYWRIGHT === 'true';

  if (useMocks && !isPlaywright) {
    await startMockWorker();
  }
}

// Kept here: outside this file, HMR rebuilds it on every update and the app refetches everything.
const getRouter = () => createBrowserRouter(routes, { basename: projectPath });

const root = ReactDOM.createRoot(document.getElementById('root')!);

setUpApp().then(() => root.render(<RouterProvider router={getRouter()} />));
