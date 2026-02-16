export interface JwtPayload {
  sub: string;      // ID do usuário
  email: string;
  role: string;
  companyId?: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: string;
    email: string;
    name: string;
    role: string;
    companyId?: string;
  };
}