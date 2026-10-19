import { test as base, expect } from '@playwright/test';
import { http, HttpResponse } from 'msw';
import type { MockServiceWorker } from 'playwright-msw';
import { createWorkerFixture } from 'playwright-msw';
import { getHandlers } from '../../src/mocks/handlers';

// Matches VITE_BASE_API_URL in .env.development, which the dev server runs with.
export const BASE_API_URL = 'http://localhost:8080/api';

type Fixtures = {
  worker: MockServiceWorker;
};

export const test = base.extend<Fixtures>({
  worker: createWorkerFixture(getHandlers(BASE_API_URL)),
});

export { expect, http, HttpResponse };
