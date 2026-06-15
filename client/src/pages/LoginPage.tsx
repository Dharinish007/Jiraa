import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function LoginPage() {
    const navigate = useNavigate();
    const { login, isAuthenticated, loading, error, clearError } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Redirect if already logged in
    useEffect(() => {
        if (isAuthenticated) {
            navigate("/dashboard", { replace: true });
        }
    }, [isAuthenticated, navigate]);

    // Clear errors when user starts typing
    useEffect(() => {
        if (error) clearError();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [email, password]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await login(email, password);
            navigate("/dashboard", { replace: true });
        } catch {
            // Error is already set in AuthContext
        } finally {
            setIsSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="auth-loading">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">📋</div>
                    <h1>Welcome Back</h1>
                    <p>Sign in to continue to TeamFlow</p>
                </div>

                {error && (
                    <div className="auth-error" id="login-error">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} id="login-form">
                    <div className="form-group">
                        <label htmlFor="login-email">Email Address</label>
                        <input
                            id="login-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            autoComplete="current-password"
                            minLength={6}
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-full"
                        disabled={isSubmitting || !email || !password}
                        id="login-submit"
                    >
                        {isSubmitting ? (
                            <>
                                <span className="spinner spinner-sm"></span>
                                Signing in...
                            </>
                        ) : (
                            "Sign In"
                        )}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Don't have an account?{" "}
                        <Link to="/registration">Create one</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;