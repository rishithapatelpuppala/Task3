const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Coffee = require("./models/Coffee");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/coffeeDB")
  .then(async () => {
    console.log("MongoDB Connected");

    // Seed initial data if collection is empty
    const count = await Coffee.countDocuments();

    if (count === 0) {
      await Coffee.insertMany([
        { name: "Espresso", votes: 0 },
        { name: "Latte", votes: 0 },
        { name: "Cappuccino", votes: 0 },
        { name: "Mocha", votes: 0 },
      ]);

      console.log("Sample coffees added");
    }
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });

// Get all coffees
app.get("/api/coffees", async (req, res) => {
  try {
    const coffees = await Coffee.find();
    res.json(coffees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Vote for coffee
app.post("/api/coffees/:id/vote", async (req, res) => {
  try {
    const coffee = await Coffee.findByIdAndUpdate(
      req.params.id,
      { $inc: { votes: 1 } },
      { new: true }
    );

    res.json(coffee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});