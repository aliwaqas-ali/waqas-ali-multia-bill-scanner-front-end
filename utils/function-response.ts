// src/utils/api-response.ts
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    details?: unknown;
  };
}

export function success<T>(data: T): ApiResponse<T> {
  return { success: true, data };
}

export function failure(message: string, details?: unknown): ApiResponse {
  return { success: false, error: { message, details } };
}
