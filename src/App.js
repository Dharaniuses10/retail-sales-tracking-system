import React, { useState, useEffect } from "react";
import "./App.css";

import SalesForm from "./components/SalesForm";
import SalesList from "./components/SalesList";
import SearchFilter from "./components/SearchFilter";
import Analytics from "./components/Analytics";

import { getSales } from "./services/api";

function App() {
  const [sales, setSales] = useState([]);
  const [filteredSales, setFilteredSales] = useState([]);

  // ✅ UPDATED FUNCTION
  const refreshSales = async () => {
    const data = await getSales();
    setSales(data);
    setFilteredSales(data);
  };

  useEffect(() => {
    refreshSales();
  }, []);

  return (
    <div className="App">
      <h1>Retail Sales Tracking System</h1>

      <SalesForm refreshSales={refreshSales} />
      <SearchFilter sales={sales} setFilteredSales={setFilteredSales} />
      <SalesList sales={filteredSales} refreshSales={refreshSales} />
      <Analytics sales={filteredSales} />
    </div>
  );
}

export default App;