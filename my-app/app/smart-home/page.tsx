import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function SmartHomePage() {
  const items = products.filter((p) => p.category === "Smart Home");
  return (
    <PaginatedProducts
      title="Smart Home"
      description="Connected home devices to automate comfort and efficiency."
      products={items}
    />
  );
}

