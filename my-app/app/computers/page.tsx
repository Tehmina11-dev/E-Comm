import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function ComputersPage() {
  const items = products.filter((p) => p.category === "Computers");
  return (
    <PaginatedProducts
      title="Computers"
      description="Lightweight laptops and computing essentials."
      products={items}
    />
  );
}

