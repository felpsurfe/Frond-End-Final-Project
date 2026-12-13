import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ErrorMessage } from '../components/ErrorMessage.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { getAuthErrorMessage } from '../utils/authErrors.js';

export function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (submitting) return;

        setErrorMsg('');

        // Impede o envio se as duas palavras-passe forem diferentes
        if (password !== confirmPassword) {
            setErrorMsg('As palavras-passe não coincidem.');
            return;
        }

        try {
            setSubmitting(true);
            await register(email.trim(), password);
            setEmail('');
            setPassword('');
            setConfirmPassword('');
            navigate('/analyze');
        } catch (error) {
            setErrorMsg(
                getAuthErrorMessage(
                    error,
                    'Não foi possível criar a conta. Tenta novamente.'
                )
            );
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section>
            <h1>Registar conta</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="register-email">Email</label>
                    <input
                        id="register-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="register-password">Palavra-passe</label>
                    <input
                        id="register-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="register-confirm-password">Confirmar palavra-passe</label>
                    <input
                        id="register-confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>

                <ErrorMessage message={errorMsg} />

                <button type="submit" disabled={submitting}>
                    {submitting ? 'A aguardar...' : 'Criar conta'}
                </button>
            </form>

            <p>
                Já tens conta? <Link to="/login">Inicia sessão</Link>
            </p>
        </section>
    );
}