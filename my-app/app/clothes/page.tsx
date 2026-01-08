import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function ClothesPage() {
  const items = products.filter((p) => p.category === "Clothing");
  return (
    <PaginatedProducts
      title="Clothes"
      description="Everyday essentials and layers."
      products={items}
    />
  );
}

