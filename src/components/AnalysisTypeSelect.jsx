export function AnalysisTypeSelect({ value, onChange, disabled = false }) {
    return (
        <div>
            <label htmlFor="analysis-type">Tipo de análise</label>
            <select
                id="analysis-type"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
            >
                <option value="Resume Review">Resume Review</option>
                <option value="Strengths and Weaknesses">Strengths and Weaknesses</option>
                <option value="Interview Preparation">Interview Preparation</option>
            </select>
        </div>
    );
}