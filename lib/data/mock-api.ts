import { Product, ProductFilters } from '@/lib/types'
import productsData from './products.json'

// Generate 100 products from the base data
function generateProducts(): Product[] {
  const baseProducts = productsData as Product[] || []
  const categories = ['Electronics', 'Clothing', 'Home & Garden', 'Sports & Outdoors', 'Books', 'Beauty & Health', 'Toys & Games', 'Food & Beverages']
  const brands = ['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Microsoft', 'Google', 'Amazon', 'Dell', 'HP']
  
  const products: Product[] = []
  
  for (let i = 0; i < 100; i++) {
    const baseProduct = baseProducts[i % baseProducts.length]
    const categoryIndex = i % categories.length
    const brandIndex = i % brands.length
    
    products.push({
      ...baseProduct,
      id: (i + 1).toString(),
      name: `${baseProduct.name} ${i > 2 ? `Model ${i - 2}` : ''}`.trim(),
      price: Math.floor(Math.random() * 1000) + 50,
      originalPrice: Math.random() > 0.7 ? Math.floor(Math.random() * 1200) + 100 : undefined,
      category: categories[categoryIndex],
      brand: brands[brandIndex],
      rating: Math.round((Math.random() * 2 + 3) * 10) / 10, // 3.0 to 5.0
      reviewCount: Math.floor(Math.random() * 5000) + 10,
      images: [
        `https://picsum.photos/800/600?random=${i + 1}`,
        `https://picsum.photos/800/600?random=${i + 101}`
      ],
      inStock: Math.random() > 0.1, // 90% in stock
      stockQuantity: Math.floor(Math.random() * 100) + 1,
      createdAt: new Date(Date.now() - Math.random() * 31536000000).toISOString(), // Random date within last year
      updatedAt: new Date().toISOString()
    })
  }
  
  return products
}

const allProducts = generateProducts()

export async function getProducts(filters?: ProductFilters): Promise<Product[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 100))
  
  let filteredProducts = [...allProducts]
  
  if (filters) {
    // Category filter
    if (filters.category) {
      filteredProducts = filteredProducts.filter(p => p.category === filters.category)
    }
    
    // Price range filter
    if (filters.priceRange) {
      const [min, max] = filters.priceRange
      filteredProducts = filteredProducts.filter(p => p.price >= min && p.price <= max)
    }
    
    // Rating filter
    if (filters.rating) {
      filteredProducts = filteredProducts.filter(p => p.rating >= filters.rating!)
    }
    
    // In stock filter
    if (filters.inStock !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.inStock === filters.inStock)
    }
    
    // Brands filter
    if (filters.brands && filters.brands.length > 0) {
      filteredProducts = filteredProducts.filter(p => filters.brands!.includes(p.brand))
    }
    
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) ||
        p.description.toLowerCase().includes(searchTerm) ||
        p.category.toLowerCase().includes(searchTerm) ||
        p.brand.toLowerCase().includes(searchTerm)
      )
    }
    
    // Sorting
    if (filters.sortBy) {
      filteredProducts.sort((a, b) => {
        let aValue: string | number | Date, bValue: string | number | Date
        
        switch (filters.sortBy) {
          case 'name':
            aValue = a.name.toLowerCase()
            bValue = b.name.toLowerCase()
            break
          case 'price':
            aValue = a.price
            bValue = b.price
            break
          case 'rating':
            aValue = a.rating
            bValue = b.rating
            break
          case 'newest':
            aValue = new Date(a.createdAt)
            bValue = new Date(b.createdAt)
            break
          default:
            return 0
        }
        
        if (aValue < bValue) return filters.sortOrder === 'desc' ? 1 : -1
        if (aValue > bValue) return filters.sortOrder === 'desc' ? -1 : 1
        return 0
      })
    }
  }
  
  return filteredProducts
}

export async function getProductById(id: string): Promise<Product | null> {
  await new Promise(resolve => setTimeout(resolve, 100))
  return allProducts.find(p => p.id === id) || null
}

export async function getCategories(): Promise<string[]> {
  return ['Electronics', 'Clothing', 'Home & Garden', 'Sports & Outdoors', 'Books', 'Beauty & Health', 'Toys & Games', 'Food & Beverages']
}

export async function getBrands(): Promise<string[]> {
  return ['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony', 'Microsoft', 'Google', 'Amazon', 'Dell', 'HP']
}