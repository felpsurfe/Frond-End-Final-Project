import { useState } from 'react';
import { AnalysisResultBox } from '../components/AnalysisResultBox.jsx';
import { ErrorMessage } from '../components/ErrorMessage.jsx';
import { Loader } from '../components/Loader.jsx';
import { ResumeForm } from '../components/ResumeForm.jsx';
import { askDeepSeek } from '../services/deepseekService.js';
import { addHistoryItem } from '../services/historyService.js';

export function AnalyzeResumePage() {
    const [resumeText, setResumeText] = useState('');
    const [analysisType, setAnalysisType] = useState('Resume Review');
    const [resultData, setResultData] = useState(null);
    const [title, setTitle] = useState('');

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [error, setError] = useState('');

    async function handleAnalyze(event) {
        event.preventDefault();
        if (loading) return;

        setError('');
        setResultData(null);
        setSaved(false);
        setLoading(true);

        try {
            const analysis = await askDeepSeek(resumeText, analysisType);
            setResultData({
                analysis,
                analysisType,
                resumeText,
            });
            setTitle(analysisType);
        } catch (err) {
            setError(err.message || 'Erro ao analisar o currículo.');
        } finally {
            setLoading(false);
        }
    }

    async function handleSave() {
        if (!resultData || saving || saved) return;

        setError('');
        setSaving(true);

        try {
            await addHistoryItem({
                title,
                analysisType: resultData.analysisType,
                resumeText: resultData.resumeText,
                analysis: resultData.analysis,
            });
            setSaved(true);
        } catch (err) {
            setError(err.message || 'Erro ao guardar no histórico.');
        } finally {
            setSaving(false);
        }
    }

    return (
        <section>
            <h1>Analisar Currículo</h1>

            <ResumeForm
                resumeText={resumeText}
                onResumeTextChange={setResumeText}
                analysisType={analysisType}
                onAnalysisTypeChange={setAnalysisType}
                onSubmit={handleAnalyze}
                loading={loading}
            />

            {loading && <Loader message="A gerar análise com IA..." />}
            <ErrorMessage message={error} />

            {resultData?.analysis && (
                <AnalysisResultBox
                    analysisType={resultData.analysisType}
                    analysis={resultData.analysis}
                    title={title}
                    onTitleChange={setTitle}
                    onSave={handleSave}
                    saving={saving}
                    saved={saved}
                />
            )}
        </section>
    );
}