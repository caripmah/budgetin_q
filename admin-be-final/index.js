const express = require("express");
const app = express();
const cors = require("cors");
const budgetRoutes = require("./routes/budget");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/user");

app.use(cors());
app.use(express.json());

app.use("/api/budgets", budgetRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, "192.168.1.30", () => {
  console.log(`Server running on http://192.168.1.30:${PORT}`);
});
