import axiosInstance from "./apiInstance";

interface RegisterData {
    name: string;
    email: string;
    password: string;
    role?: string;
}

interface LoginData {
    email: string;
    password: string;
}

interface AuthResponse {
    success: boolean;
    token: string;
    user: {
        _id: string;
        name: string;
        email: string;
        role: string;
        avatar: string;
        createdAt: string;
    };
}

interface MeResponse {
    success: boolean;
    user: {
        _id: string;
        name: string;
        email: string;
        role: string;
        avatar: string;
        createdAt: string;
    };
}

// Register a new user
export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>("/auth/register", data);
    return response.data;
};

// Login user
export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
    const response = await axiosInstance.post<AuthResponse>("/auth/login", data);
    return response.data;
};

// Get current logged-in user
export const getMe = async (): Promise<MeResponse> => {
    const response = await axiosInstance.get<MeResponse>("/auth/me");
    return response.data;
};
