import axios from 'axios';
import { http, HttpResponse } from 'msw';
import { server, TEST_BASE_API_URL } from '@mocks/server';
import { HttpVerbsUtil } from '@app-types/utility';
import { axiosActions, setupAxios } from './request';

const TEST_PATH = '/request-test';
const TEST_URL = `${TEST_BASE_API_URL}${TEST_PATH}`;

it('sets the base url and sends credentials', () => {
  const instance = axios.create();

  setupAxios('http://example.test/api', instance);

  expect(instance.defaults.baseURL).toBe('http://example.test/api');
  expect(instance.defaults.withCredentials).toBe(true);
});

it('returns the response data wrapped as a success from axiosActions', async () => {
  server.use(http.post(TEST_URL, () => HttpResponse.json({ id: 7 })));

  const result = await axiosActions<{ id: number }>({ url: TEST_PATH, method: HttpVerbsUtil.POST });

  expect(result).toEqual({ success: true, data: { id: 7 } });
});

it('returns a failure envelope instead of throwing', async () => {
  server.use(
    http.post(TEST_URL, () => HttpResponse.json({ message: 'failed', traceErrorId: 'trace-1' }, { status: 500 })),
  );

  const result = await axiosActions({ url: TEST_PATH, method: HttpVerbsUtil.POST });

  expect(result).toEqual({ success: false, error: { message: 'failed', statusCode: 500, traceId: 'trace-1' } });
});
