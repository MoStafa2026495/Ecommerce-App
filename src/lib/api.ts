const API_BASE_URL = 'https://ecommerce.routemisr.com/api/v1';

// Cache for API responses
const cache: Record<string, any> = {};

export const API_ENDPOINTS = {
  categories: `${API_BASE_URL}/categories`,
  // Add other endpoints as needed
  // products: `${API_BASE_URL}/products`,
  // brands: `${API_BASE_URL}/brands`,
};

export async function fetchCategories() {
  const cacheKey = 'categories';
  
  // Return cached data if available
  if (cache[cacheKey]) {
    return cache[cacheKey];
  }

  try {
    const response = await fetch(API_ENDPOINTS.categories, {
      headers: {
        'Content-Type': 'application/json',
        // Add any required authentication headers here if needed
      },
      // Add cache control to prevent unnecessary requests
      next: { revalidate: 3600 } // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch categories: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Transform the API response to match our Category interface
    const categories = data.data.map((category: any) => ({
      _id: category._id,
      name: category.name,
      slug: category.slug,
      image: category.image || '/images/placeholder-category.jpg',
      // Add default icon and color based on category name
      icon: getCategoryIcon(category.name),
      color: getCategoryColor(category.name)
    }));

    // Cache the result
    cache[cacheKey] = categories;
    
    return categories;
  } catch (error) {
    console.error('Error fetching categories:', error);
    // Return an empty array instead of throwing to allow the component to render fallback UI
    return [];
  }
}

// Helper function to get an icon based on category name
function getCategoryIcon(categoryName: string): string {
  const iconMap: Record<string, string> = {
    electronics: 'fas fa-laptop',
    clothing: 'fas fa-tshirt',
    home: 'fas fa-home',
    beauty: 'fas fa-spa',
    food: 'fas fa-utensils',
    books: 'fas fa-book',
    sports: 'fas fa-futbol',
    toys: 'fas fa-gamepad',
    // Add more mappings as needed
  };

  const lowerName = categoryName.toLowerCase();
  return (
    Object.entries(iconMap).find(([key]) => lowerName.includes(key))?.[1] || 'fas fa-box'
  );
}

// Helper function to get a color class based on category name
function getCategoryColor(categoryName: string): string {
  const colors = [
    'bg-primary',
    'bg-success',
    'bg-warning',
    'bg-danger',
    'bg-info',
    'bg-secondary',
    'bg-dark'
  ];
  
  // Simple hash function to get a consistent color for each category
  let hash = 0;
  for (let i = 0; i < categoryName.length; i++) {
    hash = categoryName.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  return colors[Math.abs(hash) % colors.length];
}
