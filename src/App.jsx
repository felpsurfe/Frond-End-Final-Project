// Importa Routes e Route do React Router para mapear URLs às páginas
import { Routes, Route } from 'react-router-dom';
// Importa a barra de navegação e o guarda de rotas privadas
import Navbar from './components/Navbar.jsx';
import { ProtectedRoute } from './components/ProtectedRoute.jsx';

// Importa as 6 páginas da aplicação
import { HomePage } from './pages/HomePage.jsx';
import { RegisterPage } from './pages/RegisterPage.jsx';
import { LoginPage } from './pages/LoginPage.jsx';
import { AnalyzeResumePage } from './pages/AnalyzeResumePage.jsx';
import { HistoryPage } from './pages/HistoryPage.jsx';
import { HistoryDetailsPage } from './pages/HistoryDetailsPage.jsx';

export default function App() {
    return (
        <>
            {/* Barra de navegação fixa em todas as páginas */}
            <Navbar />

            {/* Área principal onde o React Router troca a página conforme a URL */}
            <main>
                <Routes>
                    {/* Rotas públicas */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/login" element={<LoginPage />} />

                    {/* Rotas privadas: só abrem se houver sessão iniciada */}
                    <Route
                        path="/analyze"
                        element={
                            <ProtectedRoute>
                                <AnalyzeResumePage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/history"
                        element={
                            <ProtectedRoute>
                                <HistoryPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/history/:id"
                        element={
                            <ProtectedRoute>
                                <HistoryDetailsPage />
                            </ProtectedRoute>
                        }
                    />
                </Routes>
            </main>
        </>
    );
}