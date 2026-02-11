const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://admin:Latesh%40987@cluster111.7vpqgc5.mongodb.net/expense")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));


const User = mongoose.model("User", {
  username: String,
  email: String,
  password: String,
  fullName: String
});


const Expense = mongoose.model("Expense", {
  userId: String,
  expenseName: String,
  amount: Number,
  date: String,
  description: String
});


app.post("/register", async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.json({ message: "User registered successfully" });
});


app.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username, password });

  if (!user) {
    return res.json({ message: "Invalid credentials" });
  }

  res.json({ message: "Login successful", user });
});


app.post("/expenses", async (req, res) => {
  const expense = new Expense(req.body);
  await expense.save();
  res.json({ message: "Expense added" });
});


app.get("/expenses", async (req, res) => {
  const expenses = await Expense.find();
  res.json(expenses);
});


app.delete("/expenses/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Expense deleted" });
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
