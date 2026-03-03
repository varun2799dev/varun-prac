const express = require("express");

const app = express();

app.get("/products", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 3;

  try {
    const results = await fetch("https://dummyjson.com/products");
    const response = await results.json();

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;

    const resResults = response.products.slice(startIndex, endIndex);

    res.json(resResults);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

const port = 5000;
app.listen(port, () => {
  console.log(`Server start at port ${port}`);
});
