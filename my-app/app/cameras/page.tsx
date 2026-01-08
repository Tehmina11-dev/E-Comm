import PaginatedProducts from "../components/PaginatedProducts";
import { products } from "../data/products";

export default function CamerasPage() {
  const items = products.filter((p) => p.category === "Cameras");
  return (
    <PaginatedProducts
      title="Cameras"
      description="Capture adventures with stabilized action cams."
      products={items}
    />
  );
}

