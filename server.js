const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

let products = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Product CRUD API is running",
    endpoints: {
      createProduct: "POST /products",
      getAllProducts: "GET /products",
      getProductById: "GET /products/:id",
      updateProduct: "PUT /products/:id",
      deleteProduct: "DELETE /products/:id"
    }
  });
});

app.post("/products", (req, res) => {
  const { name, price, description } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res.status(400).json({ message: "Product name is required and must be a non-empty string." });
  }

  if (price === undefined || typeof price !== "number" || !Number.isFinite(price) || price < 0) {
    return res.status(400).json({ message: "Price is required and must be a non-negative number." });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ message: "Description must be a string." });
  }

  const product = {
    id: nextId++,
    name: name.trim(),
    price,
    description: description === undefined ? "" : description.trim()
  };

  products.push(product);
  return res.status(201).json({ message: "Product created successfully.", product });
});

app.get("/products", (req, res) => {
  return res.status(200).json({ count: products.length, products });
});

app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Product ID must be a positive integer." });
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.status(200).json({ product });
});

app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Product ID must be a positive integer." });
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const { name, price, description } = req.body;

  if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
    return res.status(400).json({ message: "If provided, name must be a non-empty string." });
  }

  if (price !== undefined && (typeof price !== "number" || !Number.isFinite(price) || price < 0)) {
    return res.status(400).json({ message: "If provided, price must be a non-negative number." });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ message: "If provided, description must be a string." });
  }

  if (name !== undefined) product.name = name.trim();
  if (price !== undefined) product.price = price;
  if (description !== undefined) product.description = description.trim();

  return res.status(200).json({ message: "Product updated successfully.", product });
});

app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ message: "Product ID must be a positive integer." });
  }

  const productIndex = products.findIndex((item) => item.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found." });
  }

  const [deletedProduct] = products.splice(productIndex, 1);

  return res.status(200).json({
    message: "Product deleted successfully.",
    product: deletedProduct
  });
});

app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ message: "Invalid JSON in request body." });
  }

  return res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Product CRUD API is running at http://localhost:${PORT}`);
});
