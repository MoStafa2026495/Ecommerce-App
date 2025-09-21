export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  category: string;
  rating: number;
  discount: string;
  inStock: boolean;
  image: string;
}

export interface Category {
  id: string;
  name: string;
}
