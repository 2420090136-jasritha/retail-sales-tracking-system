const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let sales = [];

// GET
app.get("/api/sales", (req, res) => {
  res.json(sales);
});

// POST
app.post("/api/sales", (req, res) => {
  sales.push(req.body);
  res.json({ message: "Added" });
});

// DELETE
app.delete("/api/sales/:id", (req, res) => {
  sales = sales.filter(s => s.transactionId !== req.params.id);
  res.json({ message: "Deleted" });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});