const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");
const YAML = require("yamljs");
const path = require("path");
const authRoutes = require("./routes/auth");
const locationRoutes = require("./routes/locations");
const reviewRoutes = require("./routes/reviews");
const bookingRoutes = require("./routes/bookings");
const tipRoutes = require("./routes/tips");
const plovRoutes = require("./routes/plov");
const { errorHandler } = require("./middleware/error");

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

const swaggerPath = path.join(__dirname, "..", "docs", "swagger.yaml");
const swaggerDocument = YAML.load(swaggerPath);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/auth", authRoutes);
app.use("/api/locations", locationRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/tips", tipRoutes);
app.use("/api/plov", plovRoutes);

app.use(errorHandler);

module.exports = { app };
