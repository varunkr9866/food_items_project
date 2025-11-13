const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const ejs = require("ejs");
const FoodItem = require("./models/FoodItem.js");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static("public"));

mongoose
  .connect("mongodb://localhost:27017/sample")
  .then(() => app.listen(3200))
  .then(() => {
    console.log("DB connected & server lisnining at 3200");
  });

app.get("/", async (req, res) => {
  const foodItems = await FoodItem.find({});
  //console.log(foodItems);

  res.render("index", { foodItems });
});

app.get("/create", (req, res) => {
  //res.sendFile(path.resolve(__dirname, "pages/create.html"));
  res.render("create");
});

app.post("/store", async (req, res) => {
  const FI = await FoodItem.create(req.body);
  console.log(FI);
  res.redirect("/");
});

app.get("/update/:id", async (req, res) => {
  const id = req.params.id;
  const FI = await FoodItem.findById(id);
  res.render("update", { foodItem: FI });
});

app.post("/update/store", async (req, res) => {
  console.log(req.body.id);

  const FI = await FoodItem.findByIdAndUpdate(
    req.body.id,
    {
      foodName: req.body.foodName,
      quantity: req.body.quantity,
    },
    { new: true }
  );
  console.log(FI);
  res.redirect("/");
});

app.get("/delete/:id", async (req, res) => {
  const id = req.params.id;
  console.log(id);
  await FoodItem.findByIdAndDelete(id);
  res.redirect('/');
});
