import { useProductStore } from "../store/ProductStore";

function ProductsPage() {
  const products = useProductStore((state) => state.products);

  return (
    <div>
      <h2>All Products</h2>
      {products.map((p) => (
        <p key={p.id}>
          {p.name} — Stock: {p.stock}
        </p>
      ))}
    </div>
  );
}
export default ProductsPage;
