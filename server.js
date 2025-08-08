const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  next();
});

app.get("/api/recipes", (req, res) => {
  fs.readFile(path.join(__dirname, "data.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Failed to read data." });
    res.json(JSON.parse(data));
  });
});

app.get("/api/recipes/:slug", (req, res) => {
  const slug = req.params.slug;
  fs.readFile(path.join(__dirname, "data.json"), "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Failed to read data." });
    const recipes = JSON.parse(data);
    const recipe = recipes.find(r => r.slug === slug);
    if (!recipe) return res.status(404).json({ error: "Recipe not found." });
    res.json(recipe);
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
