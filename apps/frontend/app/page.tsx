'use client';

import { useState, useEffect } from 'react';

interface URL {
  id: string;
  url: string;
  shortUrl: string;
  createdAt?: string;
}

export default function URLShortenerPage() {
  const [urls, setUrls] = useState<URL[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Form states
  const [newUrl, setNewUrl] = useState('');
  const [newShortUrl, setNewShortUrl] = useState('');
  
  // Edit states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editUrl, setEditUrl] = useState('');
  const [editShortUrl, setEditShortUrl] = useState('');

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  // Fetch all URLs
  const fetchUrls = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/urls`);
      if (!response.ok) throw new Error('Error al cargar URLs');
      const data = await response.json();
      setUrls(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  };

  // Create new URL
  const createUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/urls`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: newUrl, shortUrl: newShortUrl }),
      });
      
      if (!response.ok) throw new Error('Error al crear URL');
      
      setNewUrl('');
      setNewShortUrl('');
      await fetchUrls();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al crear');
    } finally {
      setLoading(false);
    }
  };

  // Update URL
  const updateUrl = async (id: string) => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/urls/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: editUrl, shortUrl: editShortUrl }),
      });
      
      if (!response.ok) throw new Error('Error al actualizar');
      
      setEditingId(null);
      await fetchUrls();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar');
    } finally {
      setLoading(false);
    }
  };

  // Delete URL
  const deleteUrl = async (id: string) => {
    if (!confirm('¿Seguro que deseas eliminar esta URL?')) return;
    
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/urls/${id}`, {
        method: 'DELETE',
      });
      
      if (!response.ok) throw new Error('Error al eliminar');
      await fetchUrls();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar');
    } finally {
      setLoading(false);
    }
  };

  // Open short URL in new tab (uses redirect endpoint)
  const openShortUrl = (shortUrl: string) => {
    const url = `${API_BASE}/${shortUrl}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Start editing
  const startEdit = (url: URL) => {
    setEditingId(url.id);
    setEditUrl(url.url);
    setEditShortUrl(url.shortUrl);
  };

  useEffect(() => {
    fetchUrls();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-blue-900 mb-10 text-center tracking-tight">
          Acortador de URLs
        </h1>

        {/* Error Display */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Create Form */}
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Crear URL Corta</h2>
          <form onSubmit={createUrl} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                URL Original
              </label>
              <input
                type="url"
                value={newUrl}
                onChange={(e) => setNewUrl(e.target.value)}
                placeholder="https://www.ejemplo.com/url-muy-larga"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400 bg-gray-50 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Short URL (slug)
              </label>
              <input
                type="text"
                value={newShortUrl}
                onChange={(e) => setNewShortUrl(e.target.value)}
                placeholder="mi-short-url"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400 bg-gray-50 transition-all"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg shadow-sm hover:bg-blue-700 hover:shadow-md disabled:bg-gray-300 disabled:cursor-not-allowed transition-all duration-200"
            >
              {loading ? 'Creando...' : 'Crear URL Corta'}
            </button>
          </form>
        </div>

        {/* URLs List */}
        <div className="bg-white rounded-xl shadow-xl border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">URLs Guardadas</h2>
          
          {loading && urls.length === 0 ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : urls.length === 0 ? (
            <p className="text-gray-500 text-center py-8 border-2 border-dashed border-gray-200 rounded-lg">No hay URLs guardadas todavía.</p>
          ) : (
            <div className="space-y-4">
              {urls.map((url) => (
                <div key={url.id} className="border border-gray-100 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300 bg-white">
                  {editingId === url.id ? (
                    // Edit Mode
                    <div className="space-y-4">
                      <input
                        type="url"
                        value={editUrl}
                        onChange={(e) => setEditUrl(e.target.value)}
                         className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
                      />
                      <input
                        type="text"
                        value={editShortUrl}
                        onChange={(e) => setEditShortUrl(e.target.value)}
                         className="w-full px-4 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-900"
                      />
                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => updateUrl(url.id)}
                          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-sm transition-colors text-sm font-medium"
                        >
                          Guardar Cambios
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 shadow-sm transition-colors text-sm font-medium"
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    // View Mode
                    <div>
                      <div className="mb-4">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-xs font-bold text-gray-500 uppercase tracking-wide">Original</span>
                        </div>
                        <p className="text-gray-900 truncate font-medium hover:text-blue-600 transition-colors" title={url.url}>{url.url}</p>
                      </div>
                      <div className="mb-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">Acortadado</span>
                        </div>
                        <p className="font-mono text-blue-700 text-lg">
                          {API_BASE}/{url.shortUrl}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => openShortUrl(url.shortUrl)}
                          className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-sm hover:shadow active:scale-95 transition-all text-sm font-semibold"
                        >
                          Probar Redirect
                        </button>
                        <button
                          onClick={() => navigator.clipboard.writeText(`${API_BASE}/${url.shortUrl}`)}
                          className="px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 hover:border-gray-300 shadow-sm transition-all text-sm font-semibold"
                        >
                          Copiar Link
                        </button>
                        <div className="flex-grow"></div>
                        <button
                          onClick={() => startEdit(url)}
                          className="px-4 py-2 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50 rounded-lg transition-colors text-sm font-semibold"
                        >
                          Editar
                        </button>
                        <button
                          onClick={() => deleteUrl(url.id)}
                          className="px-4 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors text-sm font-semibold"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
