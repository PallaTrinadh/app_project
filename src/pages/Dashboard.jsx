import { useProductStore } from "../store/ProductStore";

function Dashboard() {
  const products = useProductStore((state) => state.products);

  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
  const lowStock = products.filter((p) => p.stock < 5);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total Products: {products.length}</p>
      <p>Total Stock: {totalStock}</p>

      <h3>Low Stock Items</h3>
      {lowStock.map((p) => (
        <p style={{ color: "red" }}>{p.name}: {p.stock}</p>
      ))}
    </div>
  );
}

export default Dashboard;
