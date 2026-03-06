const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* SCHEMAS */

const productSchema = new mongoose.Schema({
  name: String,
  price: Number
});

const userSchema = new mongoose.Schema({
  name: String,
  email: String
});

const cartSchema = new mongoose.Schema({
  product: String,
  quantity: Number
});

const orderSchema = new mongoose.Schema({
  user: String,
  product: String,
  quantity: Number
});

/* MODELS */

const Product = mongoose.model("Product", productSchema);
const User = mongoose.model("User", userSchema);
const Cart = mongoose.model("Cart", cartSchema);
const Order = mongoose.model("Order", orderSchema);

/* TEST ROUTE */

app.get("/", (req,res)=>{
  res.send("API working");
});

/* PRODUCT APIs */

// Create Product
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// Get Products
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Update Product
app.put("/products/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body);
  res.json(product);
});

// Delete Product
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({message:"Product deleted"});
});

/* SERVER */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
