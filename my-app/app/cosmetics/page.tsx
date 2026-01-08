import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function CosmeticsPage() {
  const items = products.filter((p) => p.category === "Cosmetics");
  return (
    <PaginatedProducts
      title="Cosmetics"
      description="Skincare and makeup essentials."
      products={items}
    />
  );
}

