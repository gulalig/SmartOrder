import express from "express";
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/order.js";
import categoryRoutes from "./routes/category.js";
import positionRoutes from "./routes/position.js";
import analyticsRoutes from "./routes/analytics.js";
import bodyParser from "body-parser";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import keys from "./config/keys.js";
import configurePassport from './middleware/passport.js';
import passport from 'passport';
    import * as path from "node:path";

const app = express();

mongoose
  .connect(keys.mongoURI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => console.log(error));

app.use(passport.initialize())
configurePassport(passport);

app.use(cors());
app.use("/uploads", express.static("uploads"))
app.use(morgan("dev"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use("/api/auth", authRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/position", positionRoutes);
app.use("/api/analytics", analyticsRoutes);

if (process.env.NODE_ENV !== "production") {
    app.use(express.static("client/dist/client"))
    app.get("*", (req, res) => {
        res.sendFile(
            path.resolve(
                __dirname, 'client', 'dist', 'client', 'browser', 'index.html'
            ))
    })
}

export default app;
