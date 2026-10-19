import { useIntl } from 'react-intl';
import { Link } from 'react-router';
import { ITEM_ROUTES_PATHS } from '@application/routes/routesUtils';

function Home() {
  const intl = useIntl();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white px-6 py-4">
        <span className="text-lg font-semibold">{intl.formatMessage({ id: 'app.title' })}</span>
      </header>
      <main className="flex flex-col gap-4 p-6">
        <h1 className="text-2xl font-bold">{intl.formatMessage({ id: 'home.helloWorld' })}</h1>
        <Link to={ITEM_ROUTES_PATHS.BASE} className="text-blue-700 underline">
          {intl.formatMessage({ id: 'home.itemsLink' })}
        </Link>
      </main>
    </div>
  );
}

export default Home;
