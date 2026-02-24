export interface LoginRequest {
  email: string;
  password: string;
} 

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  role?: 'admin' | 'staff';  // optional if only admin creates users
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: {
    id: number;
    username: string;
    email: string;
    role: string;
  };
}