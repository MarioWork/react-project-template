import { setupWorker } from 'msw/browser';
import { getHandlers } from './handlers';

export const getWorker = (baseApiUrl: string) => setupWorker(...getHandlers(baseApiUrl));
