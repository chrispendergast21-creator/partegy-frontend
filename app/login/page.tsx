'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

// useSearchParams must sit inside a Suspense boundary (required since Next.js 14.1).
export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50" />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const response = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });

    if (response.ok) {
      // Only follow same-site paths, so the login page can't be used to redirect elsewhere.
      const requested = searchParams.get('from');
      const from = requested && requested.startsWith('/') && !requested.startsWith('//') ? requested : '/home';
      router.push(from);
    } else {
      setError('Incorrect password');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <a href="/" aria-label="Partegy home">
            <img src="/partegy-logo.png" alt="Partegy" className="h-12 w-auto" />
          </a>
        </div>

        <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8">
          <h1 className="text-2xl font-bold mb-2" style={{ color: '#0B1F4B' }}>Welcome back</h1>
          <p className="text-gray-500 mb-8">Enter your password to access the platform</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0B3D91] focus:border-transparent placeholder-gray-400"
                placeholder="Enter password"
                autoFocus
              />
            </div>

            {error && (
              <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full py-3 text-white rounded-lg font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ backgroundColor: '#0B3D91' }}
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          <a href="/" className="hover:text-gray-800 transition-colors">
            Back to home
          </a>
        </p>
      </div>
    </div>
  );
}
