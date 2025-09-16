const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// init db (creates schema + seeds on first run)
require("./config/database");

// routes
const authRoutes = require("./routes/authRoutes");
const courseRoutes = require("./routes/courseRoutes");
const lessonRoutes = require("./routes/lessonRoutes");
const liveClassRoutes = require("./routes/liveClassRoutes");
const testRoutes = require("./routes/testRoutes");
const educatorRoutes = require("./routes/educatorRoutes");
const progressRoutes = require("./routes/progressRoutes");
const subscriptionRoutes = require("./routes/subscriptionRoutes");

// mount
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/lessons", lessonRoutes);
app.use("/api/live-classes", liveClassRoutes);
app.use("/api/tests", testRoutes);
app.use("/api/educators", educatorRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/subscriptions", subscriptionRoutes);

// health
app.get("/", (req, res) => res.send("Online Learning Platform API is running..."));

// error handler (keep last)
const { errorHandler, notFound } = require("./middleware/errorHandler");
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
