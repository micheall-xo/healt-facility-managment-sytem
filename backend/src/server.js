import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import session from "express-session";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import staffRoutes from "./routes/staff.js";
import { seedAdminUser } from "./bootstrapAdmin.js";
import { requireAuth } from "./middleware/requireAuth.js";

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/st_luke_employee_management";
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const SESSION_SECRET = process.env.SESSION_SECRET || "development-session-secret";
const IS_PRODUCTION = process.env.NODE_ENV === "production";

const app = express();

app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    name: "connect.sid",
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
      mongoUrl: MONGODB_URI,
      collectionName: "sessions",
    }),
    cookie: {
      maxAge: 1000 * 60 * 60 * 8,
      httpOnly: true,
      sameSite: "lax",
      secure: IS_PRODUCTION,
    },
  })
);

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "st-luke-employee-management-api",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/staff", requireAuth, staffRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(error.status || 500).json({
    message: error.message || "Internal server error.",
  });
});

async function start() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB.");

  await seedAdminUser();

  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Unable to start server.", error);
  process.exit(1);
});
