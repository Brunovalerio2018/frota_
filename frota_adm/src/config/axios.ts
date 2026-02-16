import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosError, AxiosResponse } from 'axios';
import dotenv from 'dotenv';

dotenv.config();

// Interface para respostas da API
export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
}

class AxiosConfig {
  private api: AxiosInstance;
  private static instance: AxiosConfig;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.API_URL || 'http://localhost:3000/v1',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  // Singleton pattern
  public static getInstance(): AxiosConfig {
    if (!AxiosConfig.instance) {
      AxiosConfig.instance = new AxiosConfig();
    }
    return AxiosConfig.instance;
  }

  // Configurar interceptors
  private setupInterceptors(): void {
    // Request interceptor
    this.api.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        // Pegar token do localStorage (cliente) ou de onde estiver
        if (typeof window !== 'undefined') {
          const token = localStorage.getItem('@frota:token');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        }

        // Log em desenvolvimento
        if (process.env.NODE_ENV === 'development') {
          console.log(`🌐 [API Request] ${config.method?.toUpperCase()} ${config.url}`, {
            params: config.params,
            data: config.data
          });
        }

        return config;
      },
      (error: AxiosError) => {
        console.error('❌ Request Error:', error.message);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response: AxiosResponse) => {
        // Log em desenvolvimento
        if (process.env.NODE_ENV === 'development') {
          console.log(`✅ [API Response] ${response.config.method?.toUpperCase()} ${response.config.url}`, {
            status: response.status,
            data: response.data
          });
        }
        return response;
      },
      (error: AxiosError) => {
        // Tratamento global de erros
        if (error.response) {
          // Erro com resposta do servidor
          console.error('❌ Response Error:', {
            status: error.response.status,
            data: error.response.data,
            url: error.config?.url
          });

          // Se for 401 (Unauthorized), redirecionar para login
          if (error.response.status === 401) {
            if (typeof window !== 'undefined') {
              localStorage.removeItem('@frota:token');
              localStorage.removeItem('@frota:user');
              window.location.href = '/login';
            }
          }
        } else if (error.request) {
          // Erro de rede (servidor offline)
          console.error('❌ Network Error:', error.message);
        } else {
          // Outros erros
          console.error('❌ Error:', error.message);
        }

        return Promise.reject(error);
      }
    );
  }

  // GET
  public async get<T>(url: string, params?: any): Promise<T> {
    const response = await this.api.get<T>(url, { params });
    return response.data;
  }

  // POST
  public async post<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.post<T>(url, data);
    return response.data;
  }

  // PUT
  public async put<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.put<T>(url, data);
    return response.data;
  }

  // PATCH
  public async patch<T>(url: string, data?: any): Promise<T> {
    const response = await this.api.patch<T>(url, data);
    return response.data;
  }

  // DELETE
  public async delete<T>(url: string): Promise<T> {
    const response = await this.api.delete<T>(url);
    return response.data;
  }

  // Upload de arquivos
  public async upload<T>(url: string, file: File, onProgress?: (percentage: number) => void): Promise<T> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await this.api.post<T>(url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentage = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percentage);
        }
      },
    });

    return response.data;
  }

  // Getter para a instância do axios (caso precise)
  public getApi(): AxiosInstance {
    return this.api;
  }
}

// Exportar instância única
export const api = AxiosConfig.getInstance();