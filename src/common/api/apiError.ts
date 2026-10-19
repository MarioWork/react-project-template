import axios from 'axios';
import { ApiError, ApiFieldError } from '@app-types/models';

// The only code that reads the backend's error body. Adapt it to the project's API.
type ErrorBody = {
  message?: string;
  traceErrorId?: string;
  validationErrors?: ApiFieldError[];
};

export function toApiError(error: unknown): ApiError {
  if (!axios.isAxiosError(error)) return {};

  const body = error.response?.data as ErrorBody | undefined;

  return {
    message: body?.message,
    statusCode: error.response?.status,
    traceId: body?.traceErrorId || undefined,
    fieldErrors: body?.validationErrors,
  };
}
