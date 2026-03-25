import React, { useState } from "react";
import { addSale } from "../services/api";

const SalesForm = ({ refreshSales }) => {
  const [sale, setSale] = useState({
    transactionId: "",
    productName: "",
    quantity: "",
    totalAmount: ""
  });

  const handleChange = (e) => {
    setSale({ ...sale, [e.target.name]: e.target.value });
  };

  // ✅ UPDATED FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!sale.transactionId || !sale.productName || sale.quantity <= 0 || sale.totalAmount <= 0) {
      alert("Enter valid data!");
      return;
    }

    await addSale({
      ...sale,
      quantity: Number(sale.quantity),
      totalAmount: Number(sale.totalAmount)
    });

    setSale({
      transactionId: "",
      productName: "",
      quantity: "",
      totalAmount: ""
    });

    refreshSales();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="transactionId" placeholder="Transaction ID" value={sale.transactionId} onChange={handleChange} />
      <input name="productName" placeholder="Product Name" value={sale.productName} onChange={handleChange} />
      <input name="quantity" type="number" placeholder="Quantity" value={sale.quantity} onChange={handleChange} />
      <input name="totalAmount" type="number" placeholder="Total Amount" value={sale.totalAmount} onChange={handleChange} />
      <button type="submit">Add Sale</button>
    </form>
  );
};

export default SalesForm;