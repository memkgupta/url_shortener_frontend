import { LOGIN_ENDPOINT, REFRESH_TOKEN_ENDPOINT, REGISTER_ENDPOINT, VERIFY_AUTH_ENDPOINT } from "@/constants";
import { APIResponse, AuthResponse, AuthTokens, LoginCredentials, RegisterCredentials, User } from "@/types";
import { getAuthToken, getRefreshToken, removeAuthTokens, setAuthTokens } from "@/utils/cookies";
import api from "./api";

// Prevent multiple simultaneous auth checks
let authCheckPromise: Promise<APIResponse<User>> | null = null;

export const login = async (
  credentials: LoginCredentials
): Promise<APIResponse<AuthResponse>> => {
  try {
    const response = await api.post<APIResponse<AuthResponse>>(LOGIN_ENDPOINT, credentials);
    if (response.data.success && response.data.data) {
      const { tokens } = response.data.data;
      setAuthTokens(tokens.access_token, tokens.refresh_token);
    }
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      error: 'Login failed due to network error'
    };
  }
};

export const register = async (
  credentials: RegisterCredentials
): Promise<APIResponse<AuthResponse>> => {
  try {
    const response = await api.post<APIResponse<AuthResponse>>(REGISTER_ENDPOINT, credentials);
    if (response.data.success && response.data.data) {
      const { tokens } = response.data.data;
      setAuthTokens(tokens.access_token, tokens.refresh_token);
    }
    return response.data;
  } catch (error) {
    console.error('Registration error:', error);
    return {
      success: false,
      error: 'Registration failed due to network error'
    };
  }
};

export const refreshAuth = async (): Promise<APIResponse<AuthTokens>> => {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    return {
      success: false,
      error: "No refresh token provided"
    };
  }

  try {
    const { data: response } = await api.get<APIResponse<AuthTokens>>(
      REFRESH_TOKEN_ENDPOINT,
      {
        headers: {
          "X-REFRESH-TOKEN": refreshToken
        }
      }
    );

    if (response.success && response.data) {
      setAuthTokens(response.data.access_token, response.data.refresh_token);
    } else {
      removeAuthTokens();
    }

    return response;
  } catch (error) {
    console.error('Token refresh error:', error);
    removeAuthTokens();
    return {
      success: false,
      error: 'Failed to refresh authentication token'
    };
  }
};

const verifyTokenAndGetUserWithRefresh = async (): Promise<APIResponse<User>> => {
  // Prevent multiple simultaneous calls
  if (authCheckPromise) {
    return await authCheckPromise;
  }

  authCheckPromise = (async () => {
    try {
      // Initial attempt to verify token and get user
      let { data: verifyResponse } = await api.get<APIResponse<User>>(VERIFY_AUTH_ENDPOINT);

      // If initial verification failed, try refreshing the token
      if (!verifyResponse.success) {
        const refreshResult = await refreshAuth();

        if (refreshResult.success && refreshResult.data) {
          // Retry verification with new token
          const { data: retryResponse } = await api.get<APIResponse<User>>(VERIFY_AUTH_ENDPOINT);
          return retryResponse;
        } else {
          removeAuthTokens();
          return {
            success: false,
            error: refreshResult.error || 'Authentication failed after token refresh'
          };
        }
      }

      return verifyResponse;
    } catch (error) {
      console.error('Auth verification error:', error);
      removeAuthTokens();
      return {
        success: false,
        error: 'Network error during authentication'
      };
    }
  })();

  const result = await authCheckPromise;
  authCheckPromise = null; // Reset after completion
  return result;
};

/**
 * Log out user by removing tokens and clearing any user state
 */
export const logout = (): void => {
  removeAuthTokens();
  // Clear any pending auth checks
  authCheckPromise = null;
};

export const isAuthenticated = async (): Promise<boolean> => {
  const token = getAuthToken();
  if (!token) {
    return false;
  }

  try {
    const response = await verifyTokenAndGetUserWithRefresh();
    return response.success && !!response.data;
  } catch (error) {
    console.error('Authentication check error:', error);
    return false;
  }
};

export const getCurrentUser = async (): Promise<User | null> => {
  const token = getAuthToken();
  if (!token) {
    return null;
  }

  try {
    const response = await verifyTokenAndGetUserWithRefresh();
    if (response.success && response.data) {
      return response.data;
    } else {
      if (response.error) {
        console.error('Get current user error:', response.error);
      }
      return null;
    }
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
};