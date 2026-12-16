const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Wireless Headphones", category: "Electronics", price: 85 },
  { id: 2, name: "Cotton Hoodie", category: "Clothing", price: 45 },
  { id: 3, name: "Leather Watch Strap", category: "Accessories", price: 25 },
  { id: 4, name: "Mechanical Keyboard", category: "Electronics", price: 110 },
  { id: 5, name: "Denim Jacket", category: "Clothing", price: 70 },
  { id: 6, name: "Canvas Backpack", category: "Accessories", price: 50 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }
  return res.json({
    token: "mock-jwt-token-lab12",
    user: { email }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});