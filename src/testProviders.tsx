import { ReactNode } from 'react';
import { IntlProvider } from 'react-intl';
import translationsForUsersLocale from './application/translations';

const locale = 'en';

type Props = {
  children: ReactNode;
};

function AllProviders({ children }: Props) {
  return (
    <IntlProvider locale={locale} messages={translationsForUsersLocale[locale]}>
      {children}
    </IntlProvider>
  );
}

export default AllProviders;
