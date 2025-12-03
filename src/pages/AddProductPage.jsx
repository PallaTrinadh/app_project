import { useState } from "react";
import { useProductStore } from "../store/ProductStore";

function AddProductPage() {
  const addProduct = useProductStore((state) => state.addProduct);
  const [name, setName] = useState("");
  const [stock, setStock] = useState(0);

  const submit = () => {
    addProduct({
      id: Date.now(),
      name,
      stock: Number(stock),
    });
  };

  return (
    <div>
      <h2>Add Product</h2>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Stock" type="number" onChange={(e) => setStock(e.target.value)} />
      <button onClick={submit}>Add</button>
    </div>
  );
}

export default AddProductPage;
