export interface LoginRequestPayload {
  username: string;
  password: string;
  expiresInMins?: number;
}

export interface LoginSuccessResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export interface ApiErrorResponse {
  message: string;
}

export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  thumbnail?: string;
  images?: string[];
}

export interface ProductsListResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface AddProductRequestPayload {
  title: string;
  description: string;
  price: number;
  category: string;
  brand?: string;
  stock?: number;
}

export interface AddProductResponse extends AddProductRequestPayload {
  id: number;
}
