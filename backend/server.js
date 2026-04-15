const express = require("express");
const mongo = require("./mondoDB");
const path = require("path");
const cors = require("cors");

const userRoutes = require("./route/useRoute");
const taskRoutes = require("./route/taskRoute");

const app = express();

// 🔹 Middleware
app.use(cors());
app.use(express.json());

// 🔹 DB
mongo();

// 🔹 API Routes
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

// ✅ Path to frontend dist
const distPath = path.join(__dirname, "../frontend/dist");

// 🔹 Serve static files (JS, CSS, assets)
app.use(express.static(distPath));

// 🔹 Home route
app.get("/", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

// 🔹 React routing fallback (FIXED)
app.use((req, res) => {
  // ❌ skip API calls
  if (req.originalUrl.startsWith("/api")) return;

  // ❌ skip static files (VERY IMPORTANT)
  if (req.path.includes(".")) return;

  res.sendFile(path.join(distPath, "index.html"));
});

// 🔹 Server
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});