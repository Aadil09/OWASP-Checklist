const express = require("express");
const router = express.Router();
const db = require("./db");

// SQL Injection simulation
router.get("/user", (req, res) => {
  const query = "SELECT * FROM users WHERE id=" + req.query.id;
  res.send("Executing: " + query);
});

// IDOR
router.get("/account", (req, res) => {
  const id = req.query.id;
  const user = db.users.find(u => u.id == id);
  res.json(user);
});

module.exports = router;
