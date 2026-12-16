const express = require("express");
const router = express.Router();

// TEST ROUTE
router.get("/", (req, res) => {
  res.json([
    { id: 1, name: "Lipstick", price: 499 },
    { id: 2, name: "Kurti", price: 1299 }
  ]);
});

module.exports = router;
