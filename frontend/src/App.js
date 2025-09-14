import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Products from "./components/Products";
import Sales from "./components/Sales";
import Reports from "./components/Reports";
import "./App.css";

function App() {
  const [active, setActive] = useState("dashboard");

  return (
    <div className="app">
      <h1> Wings Cafe POS System</h1>
      <nav className="nav">
        <button onClick={() => setActive("dashboard")}>Dashboard</button>
        <button onClick={() => setActive("products")}>Products</button>
        <button onClick={() => setActive("sales")}>Sales</button>
        <button onClick={() => setActive("reports")}>Reports</button>
      </nav>

      <div className="page">
        {active === "dashboard" && <Dashboard />}
        {active === "products" && <Products />}
        {active === "sales" && <Sales />}
        {active === "reports" && <Reports />}
      </div>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Wings Cafe. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
