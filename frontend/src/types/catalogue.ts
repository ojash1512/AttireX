
import type { PaginationMeta } from "./api";

export interface ApiCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  productCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApiProductCategory {
  id: string;
  name: string;
  slug: string;
}

export interface ApiProductColor {
  name: string;
  hex: string;
}

export interface ApiProductVariant {
  id: string;
  sku: string;
  size: string;
  color: string;
  colorHex: string;
  stock: number;
}

export interface ApiProduct {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string;

  price: number;
  originalPrice: number | null;
  discountPercentage: number;

  images: string[];
  badge: string | null;

  category: ApiProductCategory;

  colors: ApiProductColor[];
  sizes: string[];
  variants: ApiProductVariant[];

  stock: number;
  inStock: boolean;

  isFeatured: boolean;
  isNewArrival: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface ApiCategoriesData {
  categories: ApiCategory[];
  total: number;
}

export interface ApiProductsData {
  products: ApiProduct[];
  pagination: PaginationMeta;
}

export interface ApiProductCollectionData {
  products: ApiProduct[];
  total: number;
}

export type ApiProductSort =
  | "featured"
  | "newest"
  | "price-low"
  | "price-high"
  | "name-az"
  | "name-za";

export interface ApiProductFilters {
  search?: string;
  categories?: string[];
  sizes?: string[];
  colors?: string[];

  minPrice?: number;
  maxPrice?: number;

  inStockOnly?: boolean;
  featured?: boolean;
  newArrival?: boolean;

  sort?: ApiProductSort;

  page?: number;
  limit?: number;
}
