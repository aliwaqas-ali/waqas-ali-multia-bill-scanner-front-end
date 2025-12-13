import {
    LOGIN_PATH,
    REGISTER_PATH,
    TOKEN_VALIDATION_PATH,
} from "@/constants/UrlPaths";
import api from "@/lib/axios";
import { ApiError } from "@/types/Backend";
import { ILoginUser } from "@/types/Login";
import { setAuthToken } from "@/utils/AuthToken";
import { AxiosError, AxiosResponse } from "axios";
import { router } from "expo-router";
import React, {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";

interface IAuthContext {
  isLoggedIn: boolean;
  loading: boolean;
  serverError: boolean;
  register: (
    name: string,
    username: string,
    email: string,
    password: string
  ) => Promise<string>;
  login: (username: string, password: string) => Promise<string | "success">;
  logout: () => void;
}

const AuthContext = createContext<IAuthContext | undefined>(undefined);

// Centralized error handler
const handleAxiosError = (
  error: AxiosError<ApiError>,
  onServerError?: () => void
): string => {
  if (!error.response) {
    onServerError?.();
    return "Server unreachable. Please try again later.";
  }

  const message = error.response?.data?.error?.message || "Unexpected error";
  const details = error.response?.data?.error?.details;
  return details ? `${message}: ${details}` : message;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState(false);

  // Verify token on app start
  useEffect(() => {
    let cancelled = false;

    const verifyAuth = async () => {
      try {
        const res = await api.get(TOKEN_VALIDATION_PATH, { timeout: 7000 });
        if (!cancelled && res.data.success) {
          setIsLoggedIn(true);
          setServerError(false);
        }
      } catch (error) {
        const err = error as AxiosError;

        // retry once (Railway wake-up)
        if (!err.response) {
          try {
            await new Promise((r) => setTimeout(r, 2500));
            const retry = await api.get(TOKEN_VALIDATION_PATH, {
              timeout: 7000,
            });
            if (!cancelled && retry.data.success) {
              setIsLoggedIn(true);
              setServerError(false);
              return;
            }
          } catch {
            if (!cancelled) setServerError(true);
          }
        } else if (err.response.status === 401) {
          setIsLoggedIn(false);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    verifyAuth();
    return () => {
      cancelled = true;
    };
  }, []);

  // Login
  const login = async (username: string, password: string): Promise<string> => {
    try {
      const response: AxiosResponse<ILoginUser> = await api.post(LOGIN_PATH, {
        username,
        password,
      });
      const authToken = response.data.data.authToken;

      if (authToken) {
        await setAuthToken(authToken);
        setIsLoggedIn(true);
        router.replace("/(protected)/home");
        return "success";
      }
      return "An error occurred";
    } catch (error) {
      return handleAxiosError(error as AxiosError<ApiError>, () => {
        setServerError(true);
        router.replace("/+not-found");
      });
    }
  };

  // Register
  const register = async (
    name: string,
    username: string,
    email: string,
    password: string
  ): Promise<string> => {
    try {
      const response: AxiosResponse<ILoginUser> = await api.post(
        REGISTER_PATH,
        { name, username, email, password }
      );
      const authToken = response.data.data.authToken;

      if (authToken) {
        await setAuthToken(authToken);
        setIsLoggedIn(true);
        router.replace("/(protected)/home");
        return "success";
      }
      return "Server error: no token returned";
    } catch (error) {
      return handleAxiosError(error as AxiosError<ApiError>, () => {
        setServerError(true);
        router.replace("/+not-found");
      });
    }
  };

  // Logout
  const logout = async () => {
    await setAuthToken(null);
    setIsLoggedIn(false);
    router.replace("/login");
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, loading, serverError, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside an AuthProvider");
  return ctx;
};
