import { Navigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

interface AdminRouteProps {
    children: React.ReactNode;
}

/**
 * AdminRoute — Wraps routes that require admin role.
 * Redirects non-admin users to /dashboard.
 * Must be used INSIDE a ProtectedRoute (assumes user is already authenticated).
 */
const AdminRoute = ({ children }: AdminRouteProps) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="auth-loading">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (!user || user.role !== "admin") {
        return <Navigate to="/dashboard" replace />;
    }

    return <>{children}</>;
};

export default AdminRoute;
