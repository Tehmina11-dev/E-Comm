import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function HomeOfficePage() {
  const items = products.filter((p) => p.category === "Home Office");
  return (
    <PaginatedProducts
      title="Home Office"
      description="Chairs, desk mats, and gear for productive workspaces."
      products={items}
    />
  );
}

