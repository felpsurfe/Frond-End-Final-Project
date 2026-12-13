import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export function HomePage() {
    const { currentUser, loadingAuth } = useAuth();

    return (
        <section>
            <h1>AI Career Assistant</h1>
            <p>
                Cola o texto do teu currículo, escolhe o tipo de análise pretendido,
                recebe feedback estruturado e guarda as análises importantes no teu
                histórico pessoal.
            </p>

            {/* Evita mostrar botões de login/registo antes de confirmar a sessão */}
            {loadingAuth ? (
                <p>A verificar sessão...</p>
            ) : currentUser ? (
                <div>
                    <p>Sessão ativa com {currentUser.email}.</p>
                    <div className="home-actions">
                        <Link to="/analyze">Analisar currículo</Link>
                        <Link to="/history">Ver histórico</Link>
                    </div>
                </div>
            ) : (
                <div className="home-actions">
                    <Link to="/login">Entrar</Link>
                    <Link to="/register">Criar conta</Link>
                </div>
            )}
        </section>
    );
}