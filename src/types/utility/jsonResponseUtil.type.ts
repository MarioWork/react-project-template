import { ApiError } from '../models/apiError.type';

export type JSONResponseUtil<T = unknown> = {
  success: boolean;
  error?: ApiError;
  data?: T;
};
