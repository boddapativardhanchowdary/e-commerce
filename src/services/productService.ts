import { DUMMY_PRODUCTS, Product } from '../constants/dummyData';

// ============================================================
// PRODUCT SERVICE — stub for Spring Boot integration
// Replace the dummy data returns with actual axios calls
// ============================================================

// Simulate API delay
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const productService = {
  /**
   * Fetch all products with optional filters
   * @api GET /api/products
   */
  async getProducts(filters?: {
    category?: string;
    condition?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sort?: string;
  }): Promise<Product[]> {
    await delay(600);
    let products = [...DUMMY_PRODUCTS];

    if (filters?.category) {
      products = products.filter((p) =>
        p.category.toLowerCase() === filters.category!.toLowerCase()
      );
    }
    if (filters?.condition) {
      products = products.filter((p) => p.condition === filters.condition);
    }
    if (filters?.minPrice !== undefined) {
      products = products.filter((p) => p.price >= filters.minPrice!);
    }
    if (filters?.maxPrice !== undefined) {
      products = products.filter((p) => p.price <= filters.maxPrice!);
    }
    if (filters?.search) {
      const q = filters.search.toLowerCase();
      products = products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q)
      );
    }

    return products;
  },

  /**
   * Fetch a single product by ID
   * @api GET /api/products/:id
   */
  async getProductById(id: string): Promise<Product | null> {
    await delay(400);
    return DUMMY_PRODUCTS.find((p) => p.id === id) || null;
  },

  /**
   * Fetch featured products
   * @api GET /api/products/featured
   */
  async getFeaturedProducts(): Promise<Product[]> {
    await delay(500);
    return DUMMY_PRODUCTS.filter((p) => p.isFeatured);
  },

  /**
   * Fetch best sellers
   * @api GET /api/products/best-sellers
   */
  async getBestSellers(): Promise<Product[]> {
    await delay(500);
    return DUMMY_PRODUCTS.filter((p) => p.isBestSeller);
  },

  /**
   * Fetch new arrivals
   * @api GET /api/products/new-arrivals
   */
  async getNewArrivals(): Promise<Product[]> {
    await delay(500);
    return DUMMY_PRODUCTS.filter((p) => p.isNewArrival);
  },

  /**
   * Fetch second-hand products
   * @api GET /api/products?condition=used
   */
  async getSecondHandProducts(): Promise<Product[]> {
    await delay(500);
    return DUMMY_PRODUCTS.filter((p) => p.condition === 'used' || p.condition === 'refurbished');
  },

  /**
   * Create a new product (seller)
   * @api POST /api/products
   */
  async createProduct(_data: Partial<Product>): Promise<{ success: boolean; message: string }> {
    await delay(800);
    return { success: true, message: 'Product created successfully!' };
  },

  /**
   * Update a product (seller)
   * @api PUT /api/products/:id
   */
  async updateProduct(_id: string, _data: Partial<Product>): Promise<{ success: boolean; message: string }> {
    await delay(800);
    return { success: true, message: 'Product updated successfully!' };
  },

  /**
   * Delete a product (seller)
   * @api DELETE /api/products/:id
   */
  async deleteProduct(_id: string): Promise<{ success: boolean; message: string }> {
    await delay(600);
    return { success: true, message: 'Product deleted successfully!' };
  },
};
