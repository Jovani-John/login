import apiClient from './client';
import { ApiResponse, RegisterData, LoginData, VerifyData, UserData } from '@/types';

// Helper functions for cookies
const setCookie = (name: string, value: string, days: number = 7) => {
  if (typeof window !== 'undefined') {
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Lax`;
  }
};

const getCookie = (name: string): string | null => {
  if (typeof window !== 'undefined') {
    const nameEQ = name + '=';
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
  }
  return null;
};

const deleteCookie = (name: string) => {
  if (typeof window !== 'undefined') {
    document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
  }
};

export const authService = {
  // Register
  async register(data: RegisterData): Promise<ApiResponse<UserData>> {
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });

    const response = await apiClient.post<ApiResponse<UserData>>(
      '/auth/register',
      formData
    );
    return response.data;
  },

  // Login
  async login(data: LoginData): Promise<ApiResponse<UserData>> {
    const formData = new FormData();
    formData.append('email', data.email);
    formData.append('password', data.password);

    const response = await apiClient.post<ApiResponse<UserData>>(
      '/auth/login',
      formData
    );
    return response.data;
  },

  // Verify Email
  async verifyEmail(code: string, token: string): Promise<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('code', code);

    const response = await apiClient.post<ApiResponse<any>>(
      '/auth/verify-email',
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },

  // Resend Verification Code
  async resendVerificationCode(token: string): Promise<ApiResponse<any>> {
    const formData = new FormData();
    
    const response = await apiClient.post<ApiResponse<any>>(
      '/auth/verify-email/resend-code',
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },

  // Get User Data
  async getUserData(token: string): Promise<ApiResponse<UserData>> {
    const response = await apiClient.get<ApiResponse<UserData>>(
      '/auth/user-data',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },

  // Logout
  async logout(token: string): Promise<ApiResponse<any>> {
    const formData = new FormData();
    
    const response = await apiClient.post<ApiResponse<any>>(
      '/auth/logout',
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  },

  // ✅ Save token to both localStorage AND cookies
  saveToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', token);
      setCookie('token', token, 7); // Save for 7 days
    }
  },

  // ✅ Save user to both localStorage AND cookies
  saveUser(user: UserData): void {
    if (typeof window !== 'undefined') {
      const userStr = JSON.stringify(user);
      localStorage.setItem('user', userStr);
      setCookie('user', userStr, 7); // Save for 7 days
    }
  },

  // ✅ Get token from localStorage OR cookies (fallback)
  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token') || getCookie('token');
    }
    return null;
  },

  // ✅ Get user from localStorage OR cookies (fallback)
  getUser(): UserData | null {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user') || getCookie('user');
      return userStr ? JSON.parse(userStr) : null;
    }
    return null;
  },

  // ✅ Clear auth data from both localStorage AND cookies
  clearAuth(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      deleteCookie('token');
      deleteCookie('user');
    }
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};