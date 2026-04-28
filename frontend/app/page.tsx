import Link from 'next/link';

export default function HomePage() {
  const pages = [
    { name: 'Login', path: '/login' },
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Transactions', path: '/transactions' },
    { name: 'Budgets', path: '/budgets' },
    { name: 'Categories', path: '/categories' },
    { name: 'Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-8 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">All Pages</h1>
      <ul className="space-y-4 w-full max-w-md">
        {pages.map((page) => (
          <li key={page.path}>
            <Link 
              href={page.path}
              className="block w-full bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center text-violet-600 font-semibold text-lg"
            >
              {page.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}