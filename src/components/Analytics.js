import React from "react";

const Analytics = ({ sales }) => {
  const total = sales.reduce((sum, s) => sum + s.totalAmount, 0);

  return (
    <div>
      <h3>Total Sales: {total}</h3>
      <h3>Total Transactions: {sales.length}</h3>
    </div>
  );
};

export default Analytics;