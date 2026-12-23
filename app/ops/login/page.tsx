'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OpsLoginPage() {
  const router = useRouter();
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/ops/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret }),
      });
      if (!res.ok) {
        setError('Secreto incorrecto o OPS_DASHBOARD_SECRET no configurado.');
        return;
      }
      router.push('/ops/metricas');
      router.refresh();
    } catch {
      setError('No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md space-y-4">
      <h1 className="text-xl font-semibold">Acceso Ops</h1>
      <p className="text-sm text-stone-600">
        Introduce el mismo valor que <code className="rounded bg-stone-200 px-1">OPS_DASHBOARD_SECRET</code>{' '}
        en el entorno.
      </p>
      <form onSubmit={onSubmit} className="space-y-3">
        <input
          type="password"
          autoComplete="current-password"
          value={secret}
          onChange={(e) => setSecret(e.target.value)}
          className="w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm"
          placeholder="Secreto"
          required
        />
        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        <button
          type="submit"
          disabled={loading}
          className="rounded-md bg-teal-800 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
        >
          {loading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
    </div>
  );
}
