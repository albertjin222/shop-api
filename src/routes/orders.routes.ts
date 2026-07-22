import { Router } from "express";
import { createOrder, listOrders } from "../controllers/orders.controller.js";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { createOrderSchema, listOrdersSchema } from "../schemas/order.schema.js";

const router = Router();

router.use(authenticate);

router.post("/", validate(createOrderSchema), createOrder);
router.get("/", validate(listOrdersSchema), listOrders);

export default router;
