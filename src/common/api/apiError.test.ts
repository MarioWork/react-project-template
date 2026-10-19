import { AxiosError, AxiosResponse } from 'axios';
import { toApiError } from './apiError';

function failedRequest(status: number, data?: unknown) {
  return new AxiosError('Request failed', undefined, undefined, undefined, { status, data } as AxiosResponse);
}

describe('toApiError', () => {
  it("maps the backend's message, status, trace id and field errors", () => {
    const fieldErrors = [{ field: 'email', reason: 'must be a valid email' }];
    const error = failedRequest(400, {
      message: 'Invalid user',
      traceErrorId: 'trace-7',
      validationErrors: fieldErrors,
    });

    expect(toApiError(error)).toEqual({
      message: 'Invalid user',
      statusCode: 400,
      traceId: 'trace-7',
      fieldErrors,
    });
  });

  it('leaves the trace id out when the backend sends none', () => {
    const apiError = toApiError(failedRequest(500, { message: 'Down', traceErrorId: '' }));

    expect(apiError.traceId).toBeUndefined();
  });

  it('keeps the status of a response with no body', () => {
    expect(toApiError(failedRequest(503))).toEqual({ statusCode: 503 });
  });

  it('gives an empty error for anything that is not a request failure', () => {
    expect(toApiError(new Error('boom'))).toEqual({});
  });
});
