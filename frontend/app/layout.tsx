"use client";

import './globals.css';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, CircleDollarSign, Home, Settings, Wallet, LogOut } from 'lucide-react';

const navigationItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/transactions', label: 'Transactions', icon: Wallet },
  { href: '/budgets', label: 'Budgets', icon: CircleDollarSign },
  { href: '/settings', label: 'Settings', icon: Settings },
] as const;

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const hideSidebar = pathname === '/login' || pathname === '/';

  const isItemActive = (href: (typeof navigationItems)[number]['href']) => {
    if (href === '/dashboard') {
      return pathname === href || pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <html lang="en" className="h-full">
      <body className="h-screen bg-slate-50 text-slate-900 antialiased overflow-hidden flex">
        {!hideSidebar && (
          <aside className="w-64 bg-white border-r border-slate-200 flex flex-col justify-between hidden md:flex h-full shadow-lg z-50">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 bg-violet-600 rounded-xl flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-slate-800">FinanceApp</span>
              </div>
              <nav className="flex flex-col gap-2">
                {navigationItems.map((item) => {
                  const isActive = isItemActive(item.href);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                        isActive 
                          ? 'bg-violet-50 text-violet-600' 
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="p-6 border-t border-slate-100">
              <Link href="/login" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-red-50 hover:text-red-600 transition-all font-medium">
                <LogOut className="w-5 h-5" />
                <span>Sign Out</span>
              </Link>
            </div>
          </aside>
        )}
        
        <main className="flex-1 h-full overflow-y-auto relative w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
