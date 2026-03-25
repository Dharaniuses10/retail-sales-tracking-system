import React, { useState } from "react";
import { deleteSale } from "../services/api";

const SalesList = ({ sales, refreshSales }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const salesPerPage = 5;

  const indexOfLastSale = currentPage * salesPerPage;
  const indexOfFirstSale = indexOfLastSale - salesPerPage;
  const currentSales = sales.slice(indexOfFirstSale, indexOfLastSale);

  const totalPages = Math.ceil(sales.length / salesPerPage);

  return (
    <div>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {currentSales.map((sale) => (
            <tr key={sale.transactionId}>
              <td>{sale.transactionId}</td>
              <td>{sale.productName}</td>
              <td>{sale.quantity}</td>
              <td>{sale.totalAmount}</td>
              <td>
                <button onClick={async () => {
                  await deleteSale(sale.transactionId);
                  refreshSales();
                }}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setCurrentPage(i + 1)}>
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SalesList;