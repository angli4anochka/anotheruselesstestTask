export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  brand?: string;
  category?: string;
  rating?: number;
  stock?: number;
  isLiked?: boolean;
  isCustom?: boolean;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
