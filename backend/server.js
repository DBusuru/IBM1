const express = require("express");
const jwt = require("jsonwebtoken");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const SECRET_KEY = "mysecret";
let reviews = [];
let users = [{ username: "testuser", password: "password" }];

// Auth login
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: "1h" });
  res.json({ token });
});

// Middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// CRUD endpoints
app.get("/api/reviews", authenticateToken, (req, res) => {
  res.json(reviews);
});

app.post("/api/reviews", authenticateToken, (req, res) => {
  const { book, review } = req.body;
  reviews.push({ book, review, user: req.user.username });
  res.json({ message: "Review added" });
});

// Run server
app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
