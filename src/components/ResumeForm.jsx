import { AnalysisTypeSelect } from './AnalysisTypeSelect.jsx';

export function ResumeForm({
    resumeText,
    onResumeTextChange,
    analysisType,
    onAnalysisTypeChange,
    onSubmit,
    loading = false,
}) {
    return (
        <form onSubmit={onSubmit}>
            <AnalysisTypeSelect
                value={analysisType}
                onChange={onAnalysisTypeChange}
                disabled={loading}
            />

            <div>
                <label htmlFor="resume-text">Texto do currículo</label>
                <textarea
                    id="resume-text"
                    rows={10}
                    placeholder="Cola aqui o texto do currículo..."
                    value={resumeText}
                    onChange={(e) => onResumeTextChange(e.target.value)}
                    disabled={loading}
                    required
                />
            </div>

            <button type="submit" disabled={loading}>
                {loading ? 'A analisar...' : 'Analisar currículo'}
            </button>
        </form>
    );
}