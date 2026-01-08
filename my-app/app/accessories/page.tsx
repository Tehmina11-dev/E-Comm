import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function AccessoriesPage() {
  const items = products.filter((p) => p.category === "Accessories");
  return (
    <PaginatedProducts
      title="Accessories"
      description="Bags, sunglasses, watches, and more."
      products={items}
    />
  );
}

