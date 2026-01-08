import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function ShoesPage() {
  const items = products.filter((p) => p.category === "Shoes");
  return (
    <PaginatedProducts
      title="Shoes"
      description="Running, casual, and outdoor footwear."
      products={items}
    />
  );
}

