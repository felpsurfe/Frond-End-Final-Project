import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {

    const { currentUser, loadingAuth, logout } = useAuth();
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate('/');
    }

    if (loadingAuth) {
        return (
            <nav>
                <span>A verificar sessão...</span>
            </nav>
        );
    }

    return (
        <header>
            <nav>
                <Link to="/">Home</Link>

                {!currentUser ? (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        <Link to="/analyze">Analyze Resume</Link>
                        <Link to="/history">History</Link>
                        <span>{currentUser.email}</span>
                        <button type="button" onClick={handleLogout}>
                            Logout
                        </button>
                    </>

                )}
            </nav>
        </header>
    );
}