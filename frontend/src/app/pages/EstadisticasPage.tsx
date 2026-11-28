import React, { useEffect, useState } from 'react';
import { Newspaper, Trash2, Loader2, AlertTriangle } from 'lucide-react';
import { getArticles, deleteArticle } from '../services/articles';
import type { Article } from '../types';

const EstadisticasPage: React.FC = () => {
  const iframeUrl =
    "https://datastudio.google.com/embed/reporting/15df7659-dfc0-4371-aa65-e5c78855214f/page/1CK6F";

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deletedId, setDeletedId] = useState<string | null>(null);

  const loadArticles = () => {
    setLoading(true);
    setError(null);
    getArticles()
      .then(setArticles)
      .catch((err) => console.error('Error al cargar noticias:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadArticles();
  }, []);

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    setError(null);
    try {
      await deleteArticle(id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
      setConfirmId(null);
      setDeletedId(id);
    } catch (err) {
      console.error('Error al eliminar noticia:', err);
      setError('No se pudo eliminar la noticia. Inténtalo de nuevo más tarde.');
      setConfirmId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-10">
        {/* Estadísticas */}
        <section>
          <h1 className="text-3xl font-bold mb-6">Estadísticas</h1>
          <div className="w-full h-[800px] border border-border">
            <iframe
              src={iframeUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              allowFullScreen
            />
          </div>
        </section>

        {/* Gestión de noticias */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-2xl font-black flex items-center gap-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              <Newspaper className="w-6 h-6 text-accent" />
              GESTIÓN DE NOTICIAS
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {articles.length} NOTA{articles.length === 1 ? '' : 'S'} PUBLICADA{articles.length === 1 ? '' : 'S'}
            </span>
          </div>

          {error && (
            <div className="bg-destructive/10 border border-destructive p-3 mb-4">
              <p className="font-mono text-xs text-destructive flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                {error}
              </p>
            </div>
          )}

          {deletedId && (
            <div className="bg-primary/10 border border-primary p-3 mb-4">
              <p className="font-mono text-xs text-primary">
                NOTA ELIMINADA CORRECTAMENTE.
              </p>
            </div>
          )}

          {loading ? (
            <div className="border border-border p-8 flex items-center justify-center">
              <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
              <span className="font-mono text-xs text-muted-foreground ml-2">
                CARGANDO NOTICIAS...
              </span>
            </div>
          ) : articles.length === 0 ? (
            <div className="border border-border p-8 text-center">
              <p className="font-mono text-xs text-muted-foreground">
                NO HAY NOTICIAS PUBLICADAS.
              </p>
            </div>
          ) : (
            <div className="border border-border divide-y divide-border">
              {articles.map((a) => (
                <div
                  key={a.id}
                  className="flex items-center justify-between gap-4 px-4 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-black text-base truncate" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                      {a.title}
                    </p>
                    <p className="font-mono text-xs text-muted-foreground mt-0.5 truncate">
                      {a.date} · {a.author} · {a.tag}
                    </p>
                  </div>

                  {confirmId === a.id ? (
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs text-destructive">¿ELIMINAR?</span>
                      <button
                        onClick={() => handleDelete(a.id)}
                        disabled={deletingId === a.id}
                        className="bg-destructive text-destructive-foreground px-3 py-1.5 font-mono text-xs tracking-widest hover:opacity-90 transition disabled:opacity-40 disabled:cursor-not-allowed"
                        aria-label={`Confirmar eliminación de ${a.title}`}
                      >
                        {deletingId === a.id ? 'ELIMINANDO...' : 'SÍ'}
                      </button>
                      <button
                        onClick={() => setConfirmId(null)}
                        disabled={deletingId === a.id}
                        className="border border-border px-3 py-1.5 font-mono text-xs tracking-widest text-muted-foreground hover:text-foreground hover:border-foreground transition disabled:opacity-40"
                        aria-label="Cancelar eliminación"
                      >
                        NO
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmId(a.id)}
                      className="shrink-0 flex items-center gap-1.5 border border-border px-3 py-1.5 font-mono text-xs tracking-widest text-muted-foreground hover:text-destructive hover:border-destructive transition-colors"
                      aria-label={`Eliminar ${a.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      ELIMINAR
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default EstadisticasPage;
