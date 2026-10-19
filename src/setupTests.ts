import '@testing-library/jest-dom/vitest';
import axios from 'axios';
import { afterAll, afterEach, beforeAll } from 'vitest';
import { server, TEST_BASE_API_URL } from './mocks/server';

axios.defaults.baseURL = TEST_BASE_API_URL;

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
