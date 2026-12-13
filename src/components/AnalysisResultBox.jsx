import ReactMarkdown from 'react-markdown';

export function AnalysisResultBox({
    analysisType,
    analysis,
    title,
    onTitleChange,
    onSave,
    saving = false,
    saved = false,
}) {
    if (!analysis) return null;

    return (
        <section aria-label="Resultado da análise">
            <h2>Resultado ({analysisType})</h2>

            <div>
                <ReactMarkdown>{analysis}</ReactMarkdown>
            </div>

            {onSave && (
                <div>
                    <label htmlFor="analysis-title">Título para guardar no histórico</label>
                    <input
                        id="analysis-title"
                        type="text"
                        placeholder="Ex: Currículo Dev Junior"
                        value={title}
                        onChange={(e) => onTitleChange(e.target.value)}
                        disabled={saving || saved}
                    />

                    <button
                        type="button"
                        onClick={onSave}
                        disabled={saving || saved}
                    >
                        {saving
                            ? 'A guardar...'
                            : saved
                                ? 'Guardado no histórico'
                                : 'Guardar no histórico'}
                    </button>
                </div>
            )}
        </section>
    );
}