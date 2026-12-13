import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { ErrorMessage } from '../components/ErrorMessage.jsx';
import { Loader } from '../components/Loader.jsx';
import {
  getHistoryItemById,
  updateHistoryItem,
} from '../services/historyService.js';

function formatErrorMessage(err, fallback) {
  if (err?.code === 'permission-denied') {
    return 'Não tens permissão para aceder ou alterar este registo.';
  }
  if (err?.code === 'not-found') {
    return 'Registo não encontrado.';
  }
  return err?.message || fallback;
}

export function HistoryDetailsPage() {
  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [title, setTitle] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadItem() {
      setError('');
      setSaved(false);
      setLoading(true);

      try {
        const data = await getHistoryItemById(id);
        if (!active) return;

        setItem(data);
        setTitle(data?.title || '');
      } catch (err) {
        if (active) {
          setItem(null);
          setError(formatErrorMessage(err, 'Erro ao carregar o detalhe.'));
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    if (id) {
      loadItem();
    } else {
      setLoading(false);
      setError('ID do registo inválido.');
    }

    return () => {
      active = false;
    };
  }, [id]);

  async function handleSave(event) {
    event.preventDefault();
    if (saving || !title.trim()) return;

    setError('');
    setSaved(false);
    setSaving(true);

    try {
      const cleanTitle = title.trim();
      await updateHistoryItem(id, cleanTitle);
      setItem((prev) => (prev ? { ...prev, title: cleanTitle } : prev));
      setTitle(cleanTitle);
      setSaved(true);
    } catch (err) {
      setError(formatErrorMessage(err, 'Erro ao atualizar o título.'));
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <div>
        <Link to="/history">← Voltar ao histórico</Link>
      </div>

      <h1>Detalhe da Análise</h1>

      {loading && <Loader message="A carregar detalhe..." />}
      <ErrorMessage message={error} />

      {!loading && !error && !item && (
        <ErrorMessage message="Registo não encontrado." />
      )}

      {!loading && item && (
        <>
          <form onSubmit={handleSave}>
            <p>
              <strong>Tipo de análise:</strong> {item.analysisType}
            </p>

            <div>
              <label htmlFor="detail-title">Título</label>
              <input
                id="detail-title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setSaved(false);
                }}
              />
            </div>

            <button type="submit" disabled={saving || !title.trim()}>
              {saving ? 'A guardar...' : 'Guardar título'}
            </button>

            {saved && <p>Título atualizado com sucesso.</p>}
          </form>

          <section>
            <h2>Análise</h2>
            <ReactMarkdown>{item.analysis}</ReactMarkdown>
          </section>

          {item.resumeText && (
            <details>
              <summary>Ver currículo original</summary>
              <pre>{item.resumeText}</pre>
            </details>
          )}
        </>
      )}
    </section>
  );
}