import { Product, Category } from '@/types/product';

export const categories: Category[] = [
  { id: 'all', name: 'All Products' },
  { id: 'fruits', name: 'Fruits' },
  { id: 'vegetables', name: 'Vegetables' },
  { id: 'dairy', name: 'Dairy' },
  { id: 'bakery', name: 'Bakery' },
  { id: 'beverages', name: 'Beverages' },
  { id: 'meat', name: 'Meat & Poultry' },
  { id: 'seafood', name: 'Seafood' },
  { id: 'snacks', name: 'Snacks' },
  { id: 'frozen', name: 'Frozen Foods' }
];

export const products: Product[] = [
  // Existing products (1-8)
  {
    id: 1,
    name: 'Fresh Organic Apples',
    price: 4.99,
    originalPrice: 6.99,
    category: 'fruits',
    rating: 4.5,
    discount: '30% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 2,
    name: 'Premium Bananas',
    price: 2.99,
    originalPrice: 3.99,
    category: 'fruits',
    rating: 4.8,
    discount: '25% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/1093038/pexels-photo-1093038.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 3,
    name: 'Fresh Strawberries',
    price: 5.99,
    originalPrice: 7.99,
    category: 'fruits',
    rating: 4.7,
    discount: '25% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/934066/pexels-photo-934066.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 4,
    name: 'Organic Carrots',
    price: 3.49,
    originalPrice: 4.49,
    category: 'vegetables',
    rating: 4.6,
    discount: '22% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/65174/pexels-photo-65174.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 5,
    name: 'Fresh Milk',
    price: 3.99,
    originalPrice: 4.99,
    category: 'dairy',
    rating: 4.9,
    discount: '20% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/2219024/pexels-photo-2219024.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 6,
    name: 'Whole Grain Bread',
    price: 2.49,
    originalPrice: 3.49,
    category: 'bakery',
    rating: 4.4,
    discount: '29% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 7,
    name: 'Premium Cheese',
    price: 8.99,
    originalPrice: 11.99,
    category: 'dairy',
    rating: 4.8,
    discount: '25% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/8651842/pexels-photo-8651842.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 8,
    name: 'Fresh Orange Juice',
    price: 4.49,
    originalPrice: 5.99,
    category: 'beverages',
    rating: 4.7,
    discount: '25% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  
  // New products (9-20)
  {
    id: 9,
    name: 'Grass-Fed Beef Steak',
    price: 15.99,
    originalPrice: 19.99,
    category: 'meat',
    rating: 4.9,
    discount: '20% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 10,
    name: 'Fresh Atlantic Salmon',
    price: 16.99,
    originalPrice: 21.99,
    category: 'seafood',
    rating: 4.8,
    discount: '23% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/842571/pexels-photo-842571.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 11,
    name: 'Organic Free-Range Eggs',
    price: 5.49,
    originalPrice: 6.99,
    category: 'dairy',
    rating: 4.7,
    discount: '21% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/162712/egg-white-food-protein-162712.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 12,
    name: 'Organic Spinach',
    price: 3.99,
    originalPrice: 4.99,
    category: 'vegetables',
    rating: 4.6,
    discount: '20% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/2252584/pexels-photo-2252584.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 13,
    name: 'Greek Yogurt',
    price: 5.99,
    originalPrice: 7.99,
    category: 'dairy',
    rating: 4.8,
    discount: '25% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/5410388/pexels-photo-5410388.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 14,
    name: 'Organic Blueberries',
    price: 6.49,
    originalPrice: 7.99,
    category: 'fruits',
    rating: 4.7,
    discount: '19% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/70862/blueberries-ripe-blueberry-berries-fruits-70862.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 15,
    name: 'Dark Chocolate Bar',
    price: 3.49,
    originalPrice: 4.99,
    category: 'snacks',
    rating: 4.9,
    discount: '30% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/2067396/pexels-photo-2067396.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 16,
    name: 'Frozen Mixed Berries',
    price: 7.99,
    originalPrice: 9.99,
    category: 'frozen',
    rating: 4.6,
    discount: '20% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/132694/pexels-photo-132694.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 17,
    name: 'Organic Quinoa',
    price: 5.99,
    originalPrice: 7.49,
    category: 'bakery',
    rating: 4.5,
    discount: '20% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 18,
    name: 'Organic Green Tea',
    price: 4.99,
    originalPrice: 6.99,
    category: 'beverages',
    rating: 4.8,
    discount: '29% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 19,
    name: 'Organic Almond Butter',
    price: 8.99,
    originalPrice: 10.99,
    category: 'snacks',
    rating: 4.7,
    discount: '18% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/1340116/pexels-photo-1340116.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: 20,
    name: 'Frozen Pizza Margherita',
    price: 6.99,
    originalPrice: 8.99,
    category: 'frozen',
    rating: 4.4,
    discount: '22% OFF',
    inStock: true,
    image: 'https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

export const featuredProductIds = [1, 2, 3, 4, 5, 6, 7, 8];

export function getFeaturedProducts(): Product[] {
  return products.filter(product => featuredProductIds.includes(product.id));
}

export function getNewArrivals(limit: number = 8): Product[] {
  // Return the most recently added products (highest IDs first)
  return [...products]
    .sort((a, b) => b.id - a.id) // Sort by ID in descending order (newest first)
    .slice(0, limit); // Return only the specified number of products
}
