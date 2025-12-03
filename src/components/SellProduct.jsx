import { useProductStore } from "../store/ProductStore";
import { useState } from "react";

function SellProduct() {
  const products = useProductStore((state) => state.products);
  const sellProduct = useProductStore((state) => state.sellProduct);

  const [id, setId] = useState("");
  const [qty, setQty] = useState("");

  const sell = () => {
    sellProduct(Number(id), Number(qty));
  };

  return (
    <div className="card-box">
      <h2>Sell Product</h2>

      <select onChange={(e) => setId(e.target.value)}>
        <option>Select Product</option>
        {products.map((p) => (
          <option value={p.id} key={p.id}>
            {p.name}
          </option>
        ))}
      </select>

      <input type="number" placeholder="Qty" onChange={(e) => setQty(e.target.value)} />
      <button onClick={sell}>Sell</button>
    </div>
  );
}

export default SellProduct;
