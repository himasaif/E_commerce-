import express from "express";
import authRoutes from "../modules/auth/auth.routes.js";
import { globalErrorHandler } from "./error-handling.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "../modules/user/user.routes.js";
import profileRouter from "../modules/profile/profile.routes.js";
import addressRouter from "../modules/address/address.routes.js";
import catogryRouter from "../modules/category/category.routes.js";
import productRouter from "../modules/product/product.routes.js";
import cartRouter from "../modules/cart/cart.routes.js";
import orederRouter from "../modules/order/order.routes.js";
const controllerHandler = (app) => {
  app.use(
    cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:5501"],
      credentials: true,
      allowedHeaders: ["Content-Type", "Authorization"],
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    })
  );
  app.use((req, res, next) => {
    res.header("Access-Control-Allow-Credentials", "true");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    next();
  });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));  
app.use(cookieParser());



  app.use("/auth", authRoutes);
  app.use("/user", userRouter);
  app.use("/profile", profileRouter);
  app.use("/address", addressRouter);
  app.use("/category", catogryRouter);
  app.use ("/product", productRouter)
  app.use("/cart", cartRouter);
  app.use("/oreder",orederRouter);
  app.get("/", (req, res) => {
    res.json({ message: "🚀 API running successfully" });
  });

  app.use((req, res, next) => {
    res.status(404).json({ message: "Route not found" });
  });
  app.use(globalErrorHandler);
};

export default controllerHandler;
