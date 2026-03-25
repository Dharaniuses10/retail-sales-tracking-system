import React, { useState } from "react";

const SearchFilter = ({ sales, setFilteredSales }) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    const filtered = sales.filter(sale =>
      sale.productName.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredSales(filtered);
  };

  return (
    <input
      placeholder="Search by product"
      value={query}
      onChange={handleSearch}
    />
  );
};

export default SearchFilter;