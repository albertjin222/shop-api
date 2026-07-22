import { Router } from "express";
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/products.controller.js";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
  listProductsSchema,
} from "../schemas/product.schema.js";

const router = Router();

router.get("/", validate(listProductsSchema), listProducts);
router.get("/:id", validate(productIdSchema), getProduct);

router.post("/", authenticate, validate(createProductSchema), createProduct);
router.patch("/:id", authenticate, validate(updateProductSchema), updateProduct);
router.delete("/:id", authenticate, validate(productIdSchema), deleteProduct);

export default router;
