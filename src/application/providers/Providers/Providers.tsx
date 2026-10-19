import { ReactNode } from 'react';
import { IntlProvider } from 'react-intl';
import translationsForUsersLocale from '@application/translations';
import ComposeProviders from './ComposeProviders';

const locale = 'en';

type ChildrenProps = { children: ReactNode };

function AppIntlProvider({ children }: ChildrenProps) {
  return (
    <IntlProvider locale={locale} messages={translationsForUsersLocale[locale]}>
      {children}
    </IntlProvider>
  );
}

const providers = [AppIntlProvider];

function Providers({ children }: ChildrenProps) {
  return <ComposeProviders providers={providers}>{children}</ComposeProviders>;
}

export default Providers;
