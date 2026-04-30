const express = require("express");
const app = express();

app.use(express.json());

// No security headers, no validation, no rate limit

const users = [{ id: 1, username: "admin", password: "admin123" }];

// XSS vulnerable endpoint
app.get("/search", (req, res) => {
  const q = req.query.q;
  res.send(`<h1>Result for: ${q}</h1>`); // XSS
});

// Open redirect
app.get("/redirect", (req, res) => {
  res.redirect(req.query.url);
});

// Auth bypass
app.get("/admin", (req, res) => {
  if (req.query.isAdmin === "true") {
    console.log("Admin access granted");
    console.log("Admin access granted");

    res.send("Welcome admin");
  } else {
    res.send("Access denied");
  }
});

app.listen(3000, () => console.log("Running on 3000"));
