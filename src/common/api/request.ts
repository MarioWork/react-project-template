import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { JSONResponseUtil } from '@app-types/utility';
import { toApiError } from './apiError';

export const setupAxios = (baseApiUrl: string, instance: AxiosInstance = axios) => {
  instance.defaults.baseURL = baseApiUrl;
  instance.defaults.withCredentials = true;
};

export const axiosActions = async <T = unknown>(config: AxiosRequestConfig): Promise<JSONResponseUtil<T>> => {
  try {
    const response = await axios(config);
    return { success: true, data: response.data as T };
  } catch (error) {
    return { success: false, error: toApiError(error) };
  }
};

export default axios;
