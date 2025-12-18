import express from "express";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";
import cartRoutes from "./routes/cartRoutes";
import {
  jsonErrorHandler,
  notFoundHandler,
  genericErrorHandler,
} from "./middleware/errorHandler";

const app = express();

// parseo de JSON
app.use(express.json());

// errores de JSON inválido → "Invalid JSON body"
app.use(jsonErrorHandler);

// rutas públicas
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

// rutas de carrito (protegidas dentro del router)
app.use("/api/cart", cartRoutes);

// 404 para rutas no existentes
app.use(notFoundHandler);

// errores genéricos
app.use(genericErrorHandler);

export default app;
