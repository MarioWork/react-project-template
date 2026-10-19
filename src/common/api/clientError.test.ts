import { toApiError } from './apiError';
import { clientApiError, clientErrorResponse, clientReadError } from './clientError';

it('builds a 422 error with no trace id', () => {
  expect(clientApiError('Could not read the file')).toEqual({ message: 'Could not read the file', statusCode: 422 });
});

it('wraps it in a failed write envelope', () => {
  expect(clientErrorResponse('Could not read the file')).toEqual({
    success: false,
    error: { message: 'Could not read the file', statusCode: 422 },
  });
});

it('throws a read error that toApiError reads back', () => {
  expect(toApiError(clientReadError('Could not read the file'))).toEqual({
    message: 'Could not read the file',
    statusCode: 422,
  });
});
