const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let sales = []; // temporary storage

// Add sale
app.post("/api/sales", (req, res) => {
  const sale = req.body;
  sales.push(sale);
  res.json({ message: "Sale added", sale });
});

// Get all sales
app.get("/api/sales", (req, res) => {
  res.json(sales);
});

// Delete sale
app.delete("/api/sales/:id", (req, res) => {
  const id = req.params.id;
  sales = sales.filter(s => s.transactionId !== id);
  res.json({ message: "Deleted successfully" });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});