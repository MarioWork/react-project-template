import {
  act,
  configure,
  render,
  renderHook,
  RenderHookOptions,
  RenderOptions,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import userEventBase from '@testing-library/user-event';
import { ReactElement } from 'react';
import { createMemoryRouter, RouteObject, RouterProvider } from 'react-router';
import translationCatalogue from './application/translations';
import AllProviders from './testProviders';

const ASYNC_QUERY_TIMEOUT_MS = 5000;

// The 1 s default is too short for a cold first render behind the mocks' delay.
configure({ asyncUtilTimeout: ASYNC_QUERY_TIMEOUT_MS });

export const translations = translationCatalogue.en;

// `delay: null` drops the waits between key presses.
export const userEvent = userEventBase.setup({ delay: null });

type Deferred<T> = {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
};

export function deferred<T>(): Deferred<T> {
  const settlers: Pick<Deferred<T>, 'resolve' | 'reject'> = { resolve: () => {}, reject: () => {} };

  const promise = new Promise<T>((resolve, reject) => {
    settlers.resolve = resolve;
    settlers.reject = reject;
  });

  return { promise, ...settlers };
}

function customRender(ui: ReactElement, options: Omit<RenderOptions, 'wrapper'> = {}) {
  return render(ui, { wrapper: AllProviders, ...options });
}

function customRenderHook<TResult, TProps>(
  hook: (props: TProps) => TResult,
  options: Omit<RenderHookOptions<TProps>, 'wrapper'> = {},
) {
  return renderHook(hook, { wrapper: AllProviders, ...options });
}

type RenderRoutesOptions = Omit<RenderOptions, 'wrapper'> & { initialEntries?: string[] };

// Real route objects, so a page's loader and action run as they do in the app.
function renderRoutes(routes: RouteObject[], { initialEntries = ['/'], ...options }: RenderRoutesOptions = {}) {
  const router = createMemoryRouter(routes, { initialEntries });

  return customRender(<RouterProvider router={router} />, options);
}

export { act, screen, waitFor, within };
export { customRender as render, customRenderHook as renderHook, renderRoutes };
