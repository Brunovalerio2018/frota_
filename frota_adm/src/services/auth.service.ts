import apiService from './api.service';
import { api } from '../config/axios';

class AuthService {
  private tokenKey = '@frota:token';
  private userKey = '@frota:user';

  // Login
  async login(email: string, password: string) {
    try {
      const response = await apiService.login(email, password);
      
      // Salvar token e usuário
      this.setToken(response.access_token);
      this.setUser(response.user);
      
      return response;
    } catch (error) {
      throw error;
    }
  }

  // Logout
  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    
    // Se estiver no navegador, redirecionar
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  }

  // Verificar se está autenticado
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!this.getToken();
  }

  // Getters e Setters
  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(this.tokenKey);
  }

  setUser(user: any) {
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  getUser(): any {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(this.userKey);
    return user ? JSON.parse(user) : null;
  }

  // Pegar header de autorização
  getAuthHeader() {
    const token = this.getToken();
    return token ? { Authorization: `Bearer ${token}` } : {};
  }
}

export default new AuthService();