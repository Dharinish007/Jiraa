import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { loginUser, registerUser, getMe } from "../api/authApi";

// User type
export interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    avatar: string;
    createdAt: string;
}

// Context type
export interface AuthContextType {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, role?: string) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

// Create context with default values
export const AuthContext = createContext<AuthContextType>({
    user: null,
    token: null,
    isAuthenticated: false,
    loading: true,
    error: null,
    login: async () => {},
    register: async () => {},
    logout: () => {},
    clearError: () => {},
});

// Provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(
        localStorage.getItem("teamflow_token")
    );
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // On mount: if token exists in localStorage, restore session
    useEffect(() => {
        const loadUser = async () => {
            const storedToken = localStorage.getItem("teamflow_token");
            if (!storedToken) {
                setLoading(false);
                return;
            }

            try {
                const data = await getMe();
                setUser(data.user);
                setToken(storedToken);
                setIsAuthenticated(true);
            } catch {
                // Token invalid or expired — clean up
                localStorage.removeItem("teamflow_token");
                setToken(null);
                setUser(null);
                setIsAuthenticated(false);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    // Login
    const login = async (email: string, password: string) => {
        try {
            setError(null);
            const data = await loginUser({ email, password });
            localStorage.setItem("teamflow_token", data.token);
            setToken(data.token);
            setUser(data.user);
            setIsAuthenticated(true);
        } catch (err: unknown) {
            const message =
                (err as { response?: { data?: { message?: string } } })?.response?.data
                    ?.message || "Login failed. Please try again.";
            setError(message);
            throw err;
        }
    };

    // Register
    const register = async (
        name: string,
        email: string,
        password: string,
        role?: string
    ) => {
        try {
            setError(null);
            const data = await registerUser({ name, email, password, role });
            localStorage.setItem("teamflow_token", data.token);
            setToken(data.token);
            setUser(data.user);
            setIsAuthenticated(true);
        } catch (err: unknown) {
            const message =
                (err as { response?: { data?: { message?: string } } })?.response?.data
                    ?.message || "Registration failed. Please try again.";
            setError(message);
            throw err;
        }
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("teamflow_token");
        setToken(null);
        setUser(null);
        setIsAuthenticated(false);
        setError(null);
    };

    // Clear error
    const clearError = () => setError(null);

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated,
                loading,
                error,
                login,
                register,
                logout,
                clearError,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};
