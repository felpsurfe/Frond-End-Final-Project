import { Link } from 'react-router-dom';

export function HistoryItemCard({ item, onDelete, deleting = false }) {
    const formattedDate = item.createdAt?.toDate
        ? item.createdAt.toDate().toLocaleDateString('pt-PT')
        : '';

    return (
        <article>
            <h3>{item.title || 'Sem título'}</h3>
            <p>Tipo: {item.analysisType}</p>
            {formattedDate && <p>Data: {formattedDate}</p>}

            <div>
                <Link to={`/history/${item.id}`}>Ver detalhe</Link>

                {onDelete && (
                    <button
                        type="button"
                        onClick={() => onDelete(item.id)}
                        disabled={deleting}
                    >
                        {deleting ? 'A eliminar...' : 'Eliminar'}
                    </button>
                )}
            </div>
        </article>
    );
}