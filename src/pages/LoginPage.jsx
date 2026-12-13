import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ErrorMessage } from '../components/ErrorMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getAuthErrorMessage } from '../utils/authErrors.js';

export function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (submitting) return;

        setErrorMsg('');

        try {
            setSubmitting(true);
            await login(email.trim(), password);
            setEmail('');
            setPassword('');
            navigate('/analyze');
        } catch (error) {
            setErrorMsg(
                getAuthErrorMessage(
                    error,
                    'Não foi possível iniciar sessão. Tenta novamente.'
                )
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section>
            <h1>Iniciar sessão</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="login-email">Email</label>
                    <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="login-password">Palavra-passe</label>
                    <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <ErrorMessage message={errorMsg} />

                <button type="submit" disabled={submitting}>
                    {submitting ? 'A aguardar...' : 'Entrar'}
                </button>
            </form>

            <p>
                Ainda não tens conta? <Link to="/register">Regista-te</Link>
            </p>
        </section>
    );
}