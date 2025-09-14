import React from "react";
import useLocalStorageState from "../hooks/useLocalStorageState";

const STORAGE_VERSION = "v3";
const LOCAL_STORAGE_KEY = "app_products";

export default function Sales() {
  const [products, setProducts] = useLocalStorageState(LOCAL_STORAGE_KEY, [], STORAGE_VERSION);
  const [sales, setSales] = useLocalStorageState("app_sales", [], STORAGE_VERSION);

  const sellProduct = (product) => {
    if (product.qty <= 0) return alert("Out of stock!");
    
    // Decrease stock
    setProducts(products.map((p) => (p.id === product.id ? { ...p, qty: p.qty - 1 } : p)));

    // Record sale
    setSales([
      ...sales,
      {
        id: Date.now(),
        productName: product.name,
        qty: 1,
        total: product.price,
        date: new Date().toLocaleDateString(),
      },
    ]);
  };

  return (
    <div>
      <h2>Sales</h2>
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <h4>{p.name}</h4>
            <p>Price: M{p.price.toFixed(2)}</p>
            <p>{p.qty > 0 ? `Stock: ${p.qty}` : "Out of stock"}</p>
            <button onClick={() => sellProduct(p)} disabled={p.qty <= 0}>
              Sell
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
