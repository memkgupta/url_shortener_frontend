import React, { createContext, useReducer, useEffect, useMemo, useContext } from "react";
import {
  AuthState,
  LoginCredentials,
  RegisterCredentials,
  User,
  AuthResponse,
} from "../types";
import {
  login,
  register,
  logout,
  isAuthenticated,
  getCurrentUser,
} from "../services/auth";
import { getAuthToken, getRefreshToken } from "@/utils/cookies";

// Action Types
type AuthAction =
  | { type: "LOGIN_REQUEST" }
  | { type: "LOGIN_SUCCESS"; payload: AuthResponse }
  | { type: "LOGIN_FAILURE"; payload: string }
  | { type: "REGISTER_REQUEST" }
  | { type: "REGISTER_SUCCESS"; payload: AuthResponse }
  | { type: "REGISTER_FAILURE"; payload: string }
  | { type: "LOGOUT" }
  | {
      type: "INITIALIZE";
      payload: {
        user: User | null;
        token: string | null;
        refreshToken: string | null;
      };
    };

// Initial State
const initialState: AuthState = {
  user: null,
  accessToken: null,
  refreshToken: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

// Context Type
interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<boolean>;
  register: (credentials: RegisterCredentials) => Promise<boolean>;
  logout: () => void;
}

// Auth Context
export const AuthContext = createContext<AuthContextType>({
  ...initialState,
  login: async () => false,
  register: async () => false,
  logout: () => {},
});

// Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case "LOGIN_REQUEST":
    case "REGISTER_REQUEST":
      return {
        ...state,
        isLoading: true,
        error: null,
      };
    case "LOGIN_SUCCESS":
    case "REGISTER_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        isLoading: false,
        user: action.payload.user,
        accessToken: action.payload.tokens.access_token, // ✅ fixed typo
        refreshToken: action.payload.tokens.refresh_token,
        error: null,
      };
    case "LOGIN_FAILURE":
    case "REGISTER_FAILURE":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    case "LOGOUT":
      return {
        ...initialState,
        isLoading: false,
      };
    case "INITIALIZE":
      return {
        ...state,
        user: action.payload.user,
        accessToken: action.payload.token,
        refreshToken: action.payload.refreshToken,
        isAuthenticated: !!action.payload.user,
        isLoading: false,
      };
    default:
      return state;
  }
};

// AuthProvider
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const initializeAuth = async () => {
      const authenticated = await isAuthenticated();

      if (!authenticated) {
        dispatch({
          type: "INITIALIZE",
          payload: { user: null, token: null, refreshToken: null },
        });
        return;
      }

      const user = await getCurrentUser();
      const token = getAuthToken();
      const refreshToken = getRefreshToken();

      if (!user || !token || !refreshToken) {
        dispatch({
          type: "INITIALIZE",
          payload: { user: null, token: null, refreshToken: null },
        });
      } else {
        dispatch({
          type: "INITIALIZE",
          payload: { user, token, refreshToken },
        });
      }
    };

    initializeAuth();
  }, []);

  // Login
  const handleLogin = async (credentials: LoginCredentials): Promise<boolean> => {
    dispatch({ type: "LOGIN_REQUEST" });

    try {
      const response = await login(credentials);

      if (response.success && response.data) {
        dispatch({
          type: "LOGIN_SUCCESS",
          payload: response.data,
        });
        return true;
      } else {
        dispatch({
          type: "LOGIN_FAILURE",
          payload: response.error || "Invalid credentials",
        });
        return false;
      }
    } catch (err) {
      dispatch({
        type: "LOGIN_FAILURE",
        payload: "Authentication failed",
      });
      return false;
    }
  };

  // Register
  const handleRegister = async (
    credentials: RegisterCredentials
  ): Promise<boolean> => {
    dispatch({ type: "REGISTER_REQUEST" });

    try {
      const response = await register(credentials);

      if (response.success && response.data) {
        dispatch({
          type: "REGISTER_SUCCESS",
          payload: response.data,
        });
        return true;
      } else {
        dispatch({
          type: "REGISTER_FAILURE",
          payload: response.error || "Registration failed",
        });
        return false;
      }
    } catch (err) {
      dispatch({
        type: "REGISTER_FAILURE",
        payload: "Registration failed",
      });
      return false;
    }
  };

  // Logout
  const handleLogout = () => {
    logout();
    dispatch({ type: "LOGOUT" });
  };

  // Memoized context
  const contextValue = useMemo(
    () => ({
      ...state,
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
    }),
    [state]
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// Hook
export const useAuth = () => {
  return useContext(AuthContext); // ✅ simplified
};
