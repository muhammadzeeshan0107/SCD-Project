"use client";

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Wallet, TrendingUp, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // MOCK LOGIN: Since there is no backend yet, we'll simulate a successful login
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network request

      const token = "mock-jwt-token-12345";
      localStorage.setItem('access_token', token);
      localStorage.setItem('token', token);
      router.push('/dashboard');
    } catch (submitError) {
      const message = submitError instanceof Error ? submitError.message : 'Unexpected error.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Left Branding Panel (Hidden on mobile) */}
      <div className="hidden lg:flex lg:w-1/2 bg-violet-600 p-12 flex-col justify-between relative overflow-hidden">
        {/* Decorative background circle */}
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-violet-500 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-violet-700 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <Wallet className="w-6 h-6 text-violet-600" />
          </div>
          <span className="text-2xl font-extrabold text-white">FinanceApp</span>
        </div>

        <div className="relative z-10 max-w-lg mt-20">
          <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
            Take complete control of your finances.
          </h1>
          <p className="text-violet-200 text-lg mb-12 leading-relaxed">
            Track expenses, manage budgets, and analyze your spending habits all in one beautifully designed dashboard.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4 text-white">
              <div className="bg-violet-500/50 p-3 rounded-xl"><TrendingUp className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold">Real-time Analytics</h3>
                <p className="text-violet-200 text-sm">Monitor your cash flow instantly.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-white">
              <div className="bg-violet-500/50 p-3 rounded-xl"><ShieldCheck className="w-6 h-6" /></div>
              <div>
                <h3 className="font-bold">Bank-grade Security</h3>
                <p className="text-violet-200 text-sm">Your data is safe and encrypted.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-violet-300 text-sm">
          © 2026 FinanceApp. All rights reserved.
        </div>
      </div>

      {/* Right Login Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12">
        <div className="w-full max-w-md bg-white p-8 sm:p-12 rounded-[2rem] shadow-xl border border-slate-100">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-violet-600 rounded-xl flex items-center justify-center">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-slate-900">FinanceApp</span>
          </div>

          <h2 className="text-3xl font-extrabold text-slate-900">Welcome Back</h2>
          <p className="mt-2 text-slate-500 mb-8">Sign in to continue managing your finances.</p>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-slate-900 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
                placeholder="you@example.com"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-bold text-slate-700">
                  Password
                </label>
                <Link href="/forgot" className="text-sm font-bold text-violet-600 hover:text-violet-700">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3.5 text-slate-900 outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500 transition-all font-medium"
                placeholder="••••••••"
                required
              />
            </div>

            {error ? <p className="text-sm font-medium text-rose-500 bg-rose-50 p-3 rounded-lg">{error}</p> : null}

            <button
              type="submit"
              disabled={isLoading}
              className="bg-violet-600 text-white rounded-xl w-full py-4 mt-2 font-bold shadow-md shadow-violet-200 hover:bg-violet-700 hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-8 text-center text-sm font-medium text-slate-600">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="font-bold text-violet-600 hover:text-violet-700">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}