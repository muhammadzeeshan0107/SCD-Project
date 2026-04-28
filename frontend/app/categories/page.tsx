"use client";

import { FormEvent, useCallback, useEffect, useState } from 'react';

type CategoryRecord = {
  id: number;
  name: string;
  color: string;
  userId: number;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

function getAuthToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  return localStorage.getItem('access_token') ?? localStorage.getItem('token');
}

function buildHeaders(): HeadersInit {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

export default function CategoriesPage() {
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [categories, setCategories] = useState<CategoryRecord[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const fetchCategories = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/categories`, {
        method: 'GET',
        headers: buildHeaders(),
      });

      if (!response.ok) {
        const errorBody = (await response.json().catch(() => null)) as { message?: string } | null;
        throw new Error(errorBody?.message ?? 'Failed to fetch categories');
      }

      const data = (await response.json()) as CategoryRecord[];
      setCategories(Array.isArray(data) ? data : []);
    } catch (fetchError) {
      const message = fetchError instanceof Error ? fetchError.message : 'Unexpected error while loading categories';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchCategories();
  }, [fetchCategories]);

  const onSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setError(null);
      setSuccess(null);

      const trimmedName = name.trim();
      if (!trimmedName) {
        setError('Category name is required');
        return;
      }

      setIsSubmitting(true);

      try {
        const response = await fetch(`${API_BASE_URL}/categories`, {
          method: 'POST',
          headers: buildHeaders(),
          body: JSON.stringify({
            name: trimmedName,
            color,
          }),
        });

        if (!response.ok) {
          const errorBody = (await response.json().catch(() => null)) as { message?: string } | null;
          throw new Error(errorBody?.message ?? 'Failed to create category');
        }

        const createdCategory = (await response.json()) as CategoryRecord;
        setCategories((previous) => [createdCategory, ...previous.filter((item) => item.id !== createdCategory.id)]);
        setName('');
        setSuccess('Category created successfully');
      } catch (submitError) {
        const message = submitError instanceof Error ? submitError.message : 'Unexpected error while creating category';
        setError(message);
      } finally {
        setIsSubmitting(false);
      }
    },
    [name, color],
  );

  return (
    <section className="mx-auto max-w-4xl space-y-8">
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-xl backdrop-blur-sm">
        <div className="mb-6 space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight text-white">Categories</h2>
          <p className="text-sm text-slate-400">Create and organize spending categories with custom colors.</p>
        </div>

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-slate-200">
              Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Groceries"
              className="w-full rounded-md border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
              maxLength={50}
              required
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="color" className="text-sm font-medium text-slate-200">
              Color
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id="color"
                type="color"
                value={color}
                onChange={(event) => setColor(event.target.value)}
                className="h-11 w-16 cursor-pointer rounded border border-slate-700 bg-slate-950 p-1"
              />
              <input
                type="text"
                value={color}
                onChange={(event) => setColor(event.target.value)}
                className="w-36 rounded-md border border-slate-700 bg-slate-950/70 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/30"
                pattern="^#([A-Fa-f0-9]{6})$"
                title="Use a valid 6-digit hex color code (e.g. #1d4ed8)"
              />
            </div>
          </div>

          {error ? <p className="rounded-md bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p> : null}
          {success ? <p className="rounded-md bg-emerald-500/10 px-3 py-2 text-sm text-emerald-300">{success}</p> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center rounded-md bg-sky-500 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Creating...' : 'Create Category'}
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-slate-100">Your Categories</h3>

        {isLoading ? (
          <p className="text-sm text-slate-400">Loading categories...</p>
        ) : categories.length === 0 ? (
          <p className="text-sm text-slate-400">No categories yet. Create your first category above.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-block h-4 w-4 rounded-full border border-white/20"
                    style={{ backgroundColor: category.color }}
                    aria-hidden
                  />
                  <span className="text-sm font-medium text-slate-100">{category.name}</span>
                </div>
                <span className="text-xs text-slate-400">{category.color}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
