import "dotenv/config";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import mongoose from "mongoose";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT ?? 4000);
const allowedOrigin = process.env.CLIENT_ORIGIN ?? "http://localhost:5173";

const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    message: { type: String, required: true, trim: true, maxlength: 5000 },
  },
  { timestamps: true },
);

const ContactMessage = mongoose.model("ContactMessage", messageSchema);
const contactPayload = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(5000),
});

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: "10kb" }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.get("/api/health", (_request, response) => {
  const connected = mongoose.connection.readyState === 1;
  response.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "database_unavailable",
  });
});

app.post("/api/contact", contactLimiter, async (request, response, next) => {
  const parsed = contactPayload.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ error: "Please provide a valid name, email, and message." });
    return;
  }

  if (mongoose.connection.readyState !== 1) {
    response.status(503).json({ error: "The contact service is temporarily unavailable." });
    return;
  }

  try {
    await ContactMessage.create(parsed.data);
    response.status(201).json({ message: "Thanks — your message has been received." });
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  console.error("API request failed:", error);
  response.status(500).json({ error: "Something went wrong. Please try again later." });
});

app.listen(port, () => {
  console.log(`Portfolio API listening on http://localhost:${port}`);
});

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI).catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
} else {
  console.error("MONGODB_URI is not set. Contact submissions will remain unavailable.");
}
