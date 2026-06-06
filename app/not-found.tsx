import { notFound } from 'next/navigation';

/**
 * Página 404 personalizada.
 * Next.js la muestra automáticamente cuando notFound() es llamado.
 */
export default function NotFound() {
  return (
    <div className="container-blog py-20 text-center">
      <h1 className="text-6xl font-bold text-gray-200 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-3">Página no encontrada</h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        El artículo que buscas no existe o fue movido. Puede que el enlace esté desactualizado.
      </p>
      <a href="/" className="btn-primary">
        ← Volver al inicio
      </a>
    </div>
  );
}
