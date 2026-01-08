import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function ElectronicsPage() {
  const items = products.filter((p) => p.category === "Electronics");
  return (
    <PaginatedProducts
      title="Electronics"
      description="Headphones, audio gear, and more."
      products={items}
    />
  );
}

