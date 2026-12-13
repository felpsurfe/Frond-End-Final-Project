import { useEffect, useState } from 'react';
import { ErrorMessage } from '../components/ErrorMessage.jsx';
import { HistoryList } from '../components/HistoryList.jsx';
import { Loader } from '../components/Loader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import {
  deleteHistoryItem,
  getHistoryItemsByUser,
} from '../services/historyService.js';

function formatErrorMessage(err, fallback) {
  if (err?.code === 'permission-denied') {
    return 'Não tens permissão para aceder ou eliminar estes registos.';
  }
  if (err?.code === 'not-found') {
    return 'Registo não encontrado.';
  }
  return err?.message || fallback;
}

export function HistoryPage() {
  const { currentUser, loadingAuth } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loadingAuth) return;

    if (!currentUser) {
      setItems([]);
      setLoading(false);
      return;
    }

    let active = true;

    async function loadHistory() {
      setError('');
      setLoading(true);
      try {
        const data = await getHistoryItemsByUser();
        if (active) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (active) {
          setError(formatErrorMessage(err, 'Erro ao carregar o histórico.'));
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHistory();

    return () => {
      active = false;
    };
  }, [currentUser, loadingAuth]);

  async function handleDelete(id) {
    if (deletingId) return;

    setError('');
    setDeletingId(id);

    try {
      await deleteHistoryItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(formatErrorMessage(err, 'Erro ao eliminar o registo.'));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section>
      <h1>Histórico de Análises</h1>

      {loading && <Loader message="A carregar histórico..." />}
      <ErrorMessage message={error} />

      {!loading && !error && (
        <HistoryList
          items={items}
          onDelete={handleDelete}
          deletingId={deletingId}
        />
      )}
    </section>
  );
}