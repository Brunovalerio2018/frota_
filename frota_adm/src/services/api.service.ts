import { api } from '../config/axios';

// Tipos
export interface Vehicle {
  id: string;
  plate: string;
  model: string;
  year: number;
  companyId: string;
  driver: string;
  status: 'active' | 'inactive' | 'maintenance';
  latitude?: number;
  longitude?: number;
  speed?: number;
  lastUpdate?: Date;
}

export interface Company {
  id: string;
  name: string;
  cnpj: string;
  phone: string;
  email: string;
  status: 'active' | 'inactive';
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'manager' | 'operator' | 'driver';
  companyId?: string;
}

export interface Alert {
  id: string;
  vehicleId: string;
  type: 'sos' | 'accident' | 'speeding' | 'maintenance' | 'geofence';
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'resolved';
  location?: string;
  createdAt: Date;
  resolvedAt?: Date;
}

export interface TrackingData {
  vehicleId: string;
  latitude: number;
  longitude: number;
  speed: number;
  direction: number;
  ignition: boolean;
  timestamp: Date;
}

class ApiService {
  // ============= AUTH =============
  async login(email: string, password: string) {
    return api.post<{ access_token: string; user: User }>('/auth/login', { email, password });
  }

  async getProfile() {
    return api.get<User>('/auth/profile');
  }

  // ============= VEHICLES =============
  async getVehicles(params?: { status?: string; companyId?: string }) {
    return api.get<Vehicle[]>('/vehicles', params);
  }

  async getVehicleById(id: string) {
    return api.get<Vehicle>(`/vehicles/${id}`);
  }

  async createVehicle(data: Partial<Vehicle>) {
    return api.post<Vehicle>('/vehicles', data);
  }

  async updateVehicle(id: string, data: Partial<Vehicle>) {
    return api.patch<Vehicle>(`/vehicles/${id}`, data);
  }

  async deleteVehicle(id: string) {
    return api.delete(`/vehicles/${id}`);
  }

  // ============= COMPANIES =============
  async getCompanies(params?: { status?: string }) {
    return api.get<Company[]>('/companies', params);
  }

  async getCompanyById(id: string) {
    return api.get<Company>(`/companies/${id}`);
  }

  async createCompany(data: Partial<Company>) {
    return api.post<Company>('/companies', data);
  }

  async updateCompany(id: string, data: Partial<Company>) {
    return api.patch<Company>(`/companies/${id}`, data);
  }

  // ============= USERS =============
  async getUsers(params?: { role?: string; companyId?: string }) {
    return api.get<User[]>('/users', params);
  }

  async getUserById(id: string) {
    return api.get<User>(`/users/${id}`);
  }

  async createUser(data: Partial<User>) {
    return api.post<User>('/users', data);
  }

  async updateUser(id: string, data: Partial<User>) {
    return api.patch<User>(`/users/${id}`, data);
  }

  async deleteUser(id: string) {
    return api.delete(`/users/${id}`);
  }

  // ============= ALERTS =============
  async getAlerts(params?: { status?: string; severity?: string; vehicleId?: string }) {
    return api.get<Alert[]>('/alerts', params);
  }

  async getAlertById(id: string) {
    return api.get<Alert>(`/alerts/${id}`);
  }

  async resolveAlert(id: string) {
    return api.patch(`/alerts/${id}/resolve`, {});
  }

  // ============= TRACKING =============
  async getVehicleLocation(vehicleId: string) {
    return api.get<TrackingData>(`/tracking/${vehicleId}/location`);
  }

  async getVehicleHistory(vehicleId: string, startDate?: Date, endDate?: Date) {
    return api.get<TrackingData[]>(`/tracking/${vehicleId}/history`, { startDate, endDate });
  }

  // ============= DASHBOARD =============
  async getDashboardStats() {
    return api.get<{
      totalVehicles: number;
      activeVehicles: number;
      totalAlerts: number;
      activeAlerts: number;
      onlineDrivers: number;
    }>('/dashboard/stats');
  }

  async getRecentVehicles() {
    return api.get<Vehicle[]>('/dashboard/recent-vehicles');
  }

  async getActiveAlerts() {
    return api.get<Alert[]>('/dashboard/active-alerts');
  }
}

export default new ApiService();