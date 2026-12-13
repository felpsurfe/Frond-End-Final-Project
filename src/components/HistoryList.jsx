import { HistoryItemCard } from './HistoryItemCard.jsx';

export function HistoryList({ items, onDelete, deletingId = null }) {
    if (!items || items.length === 0) {
        return <p>Ainda não tens análises guardadas no histórico.</p>;
    }

    return (
        <section aria-label="Lista de análises guardadas">
            {items.map((item) => (
                <HistoryItemCard
                    key={item.id}
                    item={item}
                    onDelete={onDelete}
                    deleting={deletingId === item.id}
                />
            ))}
        </section>
    );
}