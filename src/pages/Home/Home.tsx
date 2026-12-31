import { Link } from 'react-router';
import { ITEM_ROUTES_PATHS } from '@application/routes/routesUtils';
import { buttonVariants } from '@components/ui/button';
import { cn } from '@utils/classNameUtils';

function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b px-6 py-4">
        <span className="text-lg font-semibold">React Project Template</span>
      </header>
      <main className="flex flex-col gap-4 p-6">
        <h1 className="text-2xl font-bold">Hello world</h1>
        <Link
          to={ITEM_ROUTES_PATHS.BASE}
          className={cn(buttonVariants({ variant: 'link' }), 'self-start px-0 underline')}
        >
          See the items example
        </Link>
      </main>
    </div>
  );
}

export default Home;
