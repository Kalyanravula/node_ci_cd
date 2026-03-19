const express = require("express");
const app = express();
require("dotenv").config();

app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.status(200).send("API is running");
});

// simple endpoint
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello World" });
});

// param example
app.get("/api/user/:name", (req, res) => {
  const { name } = req.params;
  res.json({ user: name });
});

module.exports = app;