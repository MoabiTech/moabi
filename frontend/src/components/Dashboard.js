import React, { useEffect } from "react";
import useLocalStorageState from "../hooks/useLocalStorageState";

const STORAGE_VERSION = "v3"; // must match Products.js
const LOCAL_STORAGE_KEY = "app_products"; // same key used in Products.js

const defaultProducts = [
  { id: 1, name: "Espresso", price: 2.5, qty: 50, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348" },
  { id: 2, name: "Cappuccino", price: 3.5, qty: 40, image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93" },
  { id: 3, name: "Latte", price: 4.0, qty: 35, image: "https://images.unsplash.com/photo-1523942839745-7848d4b6b4d6" },
  { id: 4, name: "Croissant", price: 2.0, qty: 60, image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b" },
  { id: 5, name: "Muffin", price: 2.5, qty: 45, image: "https://images.unsplash.com/photo-1604908176997-3f6a3a2c7b3c" },
  { id: 6, name: "Danish Pastry", price: 3.0, qty: 30, image: "https://images.unsplash.com/photo-1609400051730-0e7a4e3a14f8" },
  { id: 7, name: "Bagel", price: 2.0, qty: 50, image: "https://images.unsplash.com/photo-1608198093002-0c9e8f7a4f6a" },
  { id: 8, name: "Ham & Cheese Sandwich", price: 5.0, qty: 25, image: "https://images.unsplash.com/photo-1604908176997-3f6a3a2c7b3c" },
  { id: 9, name: "Fruit Salad", price: 4.5, qty: 20, image: "https://images.unsplash.com/photo-1572441710534-680c9f4b0d4f" },
  { id: 10, name: "Iced Coffee", price: 3.5, qty: 30, image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60" },
  { id: 11, name: "Strawberry Tart", price: 6.0, qty: 15, image: "https://images.unsplash.com/photo-1605478031469-3f6a3a2c7b3c" },
  { id: 12, name: "Berry Tart", price: 6.0, qty: 15, image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f" },
];

export default function Dashboard() {
  const [products, setProducts] = useLocalStorageState(LOCAL_STORAGE_KEY, defaultProducts, STORAGE_VERSION);

  // Ensure defaults are loaded if localStorage is empty
  useEffect(() => {
    if (!products || products.length === 0) {
      setProducts(defaultProducts);
    }
  }, []);

  return (
    <div>
      <h2>Dashboard Overview</h2>
      <div className="grid">
        {products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          products.map((p) => (
            <div key={p.id} className="product-card">
              <img src={p.image} alt={p.name} className="product-img" />
              <h3>{p.name}</h3>
              <p>Price: M{p.price.toFixed(2)}</p>
              <p>Stock: {p.qty}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
