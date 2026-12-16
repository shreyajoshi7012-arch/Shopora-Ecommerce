const express = require("express");
const router = express.Router();

// TEST ROUTE
router.get("/test", (req, res) => {
  res.json({ message: "Auth route working" });
});

module.exports = router;
