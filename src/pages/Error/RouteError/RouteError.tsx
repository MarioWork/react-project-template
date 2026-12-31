import { Link } from 'react-router';
import { BASE_ROUTES_PATHS } from '@application/routes/routesUtils';
import { buttonVariants } from '@components/ui/button';
import { cn } from '@utils/classNameUtils';

function RouteError() {
  return (
    <main className="flex flex-col gap-4 p-6">
      <h1 className="text-2xl font-bold">Page not available</h1>
      <p>Something went wrong. Please try again.</p>
      <Link
        to={BASE_ROUTES_PATHS.HOME}
        className={cn(buttonVariants({ variant: 'link' }), 'self-start px-0 underline')}
      >
        Back to home
      </Link>
    </main>
  );
}

export default RouteError;
