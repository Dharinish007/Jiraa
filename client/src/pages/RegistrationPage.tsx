import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function RegistrationPage() {
    const navigate = useNavigate();
    const { register, isAuthenticated, loading, error, clearError } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState("member");
    const [localError, setLocalError] = useState("");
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
        if (localError) setLocalError("");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [name, email, password, confirmPassword, role]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Client-side validation
        if (password !== confirmPassword) {
            setLocalError("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            setLocalError("Password must be at least 6 characters");
            return;
        }

        setIsSubmitting(true);

        try {
            await register(name, email, password, role);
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

    const displayError = localError || error;

    return (
        <div className="auth-page">
            <div className="auth-card">
                <div className="auth-header">
                    <div className="auth-logo">🚀</div>
                    <h1>Create Account</h1>
                    <p>Join TeamFlow and start collaborating</p>
                </div>

                {displayError && (
                    <div className="auth-error" id="register-error">
                        {displayError}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit} id="register-form">
                    <div className="form-group">
                        <label htmlFor="register-name">Full Name</label>
                        <input
                            id="register-name"
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            autoComplete="name"
                            autoFocus
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-email">Email Address</label>
                        <input
                            id="register-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            autoComplete="email"
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="register-password">Password</label>
                            <input
                                id="register-password"
                                type="password"
                                placeholder="Min 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="register-confirm">Confirm</label>
                            <input
                                id="register-confirm"
                                type="password"
                                placeholder="Re-enter password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                autoComplete="new-password"
                                minLength={6}
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="register-role">Role</label>
                        <select
                            id="register-role"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="member">Member</option>
                            <option value="manager">Project Manager</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-full"
                        disabled={
                            isSubmitting || !name || !email || !password || !confirmPassword
                        }
                        id="register-submit"
                    >
                        {isSubmitting ? (
                            <>
                                <span className="spinner spinner-sm"></span>
                                Creating Account...
                            </>
                        ) : (
                            "Create Account"
                        )}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default RegistrationPage;