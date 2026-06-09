import Link from "next/link";
import ProductDetail from "@/components/product/ProductDetail";
import { products } from "@/constants/products";

interface PageProps {
  params: {
    id: string;
  };
}

export async function generateMetadata({ params }: PageProps) {
  const product = products.find((item) => item.id === params.id);

  return {
    title: product ? `${product.title} | ShopMaxX` : "Product not found",
    description: product
      ? product.description
      : "Product not found in the catalog.",
  };
}

export default function ProductPage({ params }: PageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
        <Link
          href="/"
          className="hover:text-indigo-600 dark:hover:text-indigo-400"
        >
          Home
        </Link>
        <span>/</span>
        <span>Product Details</span>
      </div>
      <ProductDetail id={params.id} />
    </div>
  );
}
