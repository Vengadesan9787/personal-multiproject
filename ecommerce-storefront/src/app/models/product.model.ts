export interface Product {
  id: string;
  name: string;
  category: 'Electronics' | 'Audio' | 'Wearables' | 'Accessories';
  price: number;
  rating: number;
  image: string;
  description: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface FilterState {
  searchTerm: string;
  category: string;
  sortBy: 'price-asc' | 'price-desc' | 'rating';
}
