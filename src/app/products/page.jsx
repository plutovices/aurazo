import ProductCatalog from "../../components/products/ProductCatalog";
import ProductSpecifications from "../../components/products/ProductSpecifications";
import styles from "./product.module.css";

export const metadata = {
  title: "Our Products | Aurazo",
  description: "Explore Aurazo home energy storage and inverter solutions.",
};

export default function ProductsPage() {
  return (
    <main className={styles.page}>
      <ProductCatalog />
      <ProductSpecifications />
    </main>
  );
}
