import { useCallback } from 'react';
import { useIntl } from 'react-intl';

// A yup message here is a translation id, not text.
export function useFormatError() {
  const intl = useIntl();

  return useCallback((message: string) => intl.formatMessage({ id: message }), [intl]);
}
