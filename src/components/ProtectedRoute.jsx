import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { Loader } from "./Loader";

export function ProtectedRoute({ children }) {
    const { currentUser, loadingAuth } = useAuth();

    if (loadingAuth) {
        return <Loader message="A verificar sessão..." />;
    }

    if (!currentUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
}