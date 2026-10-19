import { useEffect, useRef } from 'react';
import { useFetcher as useFetcherRouter } from 'react-router';
import { JSONResponseUtil } from '@app-types/utility';

type UseFetcherOptions<T> = {
  key?: string;
  onSubmit?: (data: T) => void;
};

export function useFetcher<T extends JSONResponseUtil>({ key, onSubmit }: UseFetcherOptions<T> = {}): ReturnType<
  typeof useFetcherRouter<T>
> {
  const fetcher = useFetcherRouter<T>({ key });

  // A new data object means a submit just finished. Watching `submitting` end misses a fast answer.
  const lastHandledData = useRef<T | undefined>(undefined);

  useEffect(() => {
    // A client action's answer reaches the fetcher unserialised, as the action returned it.
    const data = fetcher.data as T | undefined;
    const isNewAnswer = data !== undefined && data !== lastHandledData.current;

    if (!isNewAnswer) return;

    lastHandledData.current = data;

    onSubmit?.(data);
  }, [fetcher.data]);

  const guardedSubmit: typeof fetcher.submit = (...args) => {
    if (fetcher.state === 'submitting') return Promise.resolve();
    return fetcher.submit(...args);
  };

  return { ...fetcher, submit: guardedSubmit };
}
