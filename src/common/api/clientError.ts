import { AxiosError, AxiosResponse } from 'axios';
import { ApiError } from '@app-types/models';
import { JSONResponseUtil } from '@app-types/utility';

// 422 marks it as the user's to fix, so the UI can show this message as is.
const CLIENT_ERROR_STATUS = 422;

export const clientApiError = (message: string): ApiError => ({ message, statusCode: CLIENT_ERROR_STATUS });

export const clientErrorResponse = <T = unknown>(message: string): JSONResponseUtil<T> => ({
  success: false,
  error: clientApiError(message),
});

// A response is attached so the error page reads the status and `toApiError` the message.
export const clientReadError = (message: string): AxiosError => {
  const error = new AxiosError(message);

  error.response = {
    data: { message },
    status: CLIENT_ERROR_STATUS,
    statusText: '',
    headers: {},
    config: error.config ?? { headers: {} },
  } as AxiosResponse;

  return error;
};
