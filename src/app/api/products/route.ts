import { NextResponse } from "next/server";
import { products } from "@/constants/products";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const search = url.searchParams.get("search")?.toLowerCase() ?? "";
  const category = url.searchParams.get("category")?.toLowerCase() ?? "all";
  const page = Number(url.searchParams.get("page") ?? "1");
  const limit = Number(url.searchParams.get("limit") ?? "12");
  const minPrice = Number(url.searchParams.get("minPrice") ?? "0");
  const maxPrice = Number(url.searchParams.get("maxPrice") ?? "99999");
  const minRating = Number(url.searchParams.get("minRating") ?? "0");

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      product.description.toLowerCase().includes(search);

    const matchesCategory =
      category === "all" || product.category.toLowerCase() === category;
    const matchesPrice = product.price >= minPrice && product.price <= maxPrice;
    const matchesRating = product.rating >= minRating;

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  const startIndex = (page - 1) * limit;
  const pageProducts = filteredProducts.slice(startIndex, startIndex + limit);

  return NextResponse.json({
    items: pageProducts,
    total: filteredProducts.length,
    page,
    limit,
  });
}
