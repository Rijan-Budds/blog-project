export interface User {
  id: number;
  name: string;
  email: string;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
  author: string;
  date: string;
  category: PostCategory;
}

export type PostCategory = 'Technology' | 'Design' | 'Development' | 'Marketing';

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<AuthResponse>;
  register: (name: string, email: string, password: string) => Promise<AuthResponse>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface AuthResponse {
  success: boolean;
  error?: string;
}

export interface CreatePostInput {
  title: string;
  body: string;
  category: PostCategory;
  userId: number;
}

export interface UpdatePostInput {
  title?: string;
  body?: string;
  category?: PostCategory;
}

export interface ApiResponse {
  success: boolean;
  error?: string;
}

export type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  category?: string;
  title?: string;
  body?: string;
}