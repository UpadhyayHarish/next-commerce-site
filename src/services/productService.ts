import { apiClient } from "@/services/api";
import type { Product } from "@/types";

export type ProductQuery = {
  search?: string;
  category?: string;
  page?: number;
  limit?: number;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
};

export type ProductResponse = {
  items: Product[];
  total: number;
  page: number;
  limit: number;
};

export async function getProducts(
  query: ProductQuery = {},
): Promise<ProductResponse> {
  const params = {
    search: query.search ?? "",
    category: query.category ?? "all",
    page: query.page ?? 1,
    limit: query.limit ?? 12,
    minPrice: query.minPrice ?? 0,
    maxPrice: query.maxPrice ?? 99999,
    minRating: query.minRating ?? 0,
  };

  const response = await apiClient.get<ProductResponse>("/products", {
    params,
  });
  return response.data;
}

export async function getProductById(id: string): Promise<Product> {
  const response = await apiClient.get<Product[]>("/products");
  const product = response.data.find((item) => item.id === id);

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
}
