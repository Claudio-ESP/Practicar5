import { Router, Request, Response } from "express";
import Product from "../models/Product";
import { authMiddleware } from "../middleware/auth";

const router = Router();

// GET /api/products (público)
router.get("/", async (req: Request, res: Response) => {
  try {
    const products = await Product.find();
    return res.status(200).json(products);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// POST /api/products (autenticado) - crear producto
router.post("/", authMiddleware, async (req: Request, res: Response) => {
  try {
    const { name, description, price, stock, category } = req.body || {};

    if (!name || typeof name !== "string") {
      return res.status(400).json({ message: "Invalid name" });
    }
    if (typeof price !== "number" || price <= 0) {
      return res.status(400).json({ message: "Invalid price" });
    }
    if (typeof stock !== "number" || stock < 0) {
      return res.status(400).json({ message: "Invalid stock" });
    }
    if (!category || typeof category !== "string") {
      return res.status(400).json({ message: "Invalid category" });
    }

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
    });

    return res.status(201).json(product);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

// PUT /api/products/:id/stock (autenticado) - actualizar stock
router.put(
  "/:id/stock",
  authMiddleware,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { stock } = req.body || {};

      if (typeof stock !== "number" || stock < 0) {
        return res.status(400).json({ message: "Invalid stock" });
      }

      const product = await Product.findByIdAndUpdate(
        id,
        { stock },
        { new: true }
      );

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      return res.status(200).json(product);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ message: "Internal server error" });
    }
  }
);

export default router;
