import { Response, NextFunction } from "express";
import mongoose from "mongoose";
import { Order } from "../models/Order.js";
import { Product } from "../models/Product.js";
import { AuthRequest } from "../middleware/auth.js";
import { AppError } from "../utils/AppError.js";
import { CreateOrderInput } from "../schemas/order.schema.js";

export async function createOrder(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  const session = await mongoose.startSession();

  try {
    const { items } = req.body as CreateOrderInput;
    const userId = req.user!._id;

    session.startTransaction();

    const orderItems: {
      product: mongoose.Types.ObjectId;
      name: string;
      price: number;
      quantity: number;
    }[] = [];
    let total = 0;

    for (const item of items) {
      const product = await Product.findById(item.productId).session(session);

      if (!product || !product.isActive) {
        throw new AppError(`Product not available: ${item.productId}`, 400);
      }

      if (product.stock < item.quantity) {
        throw new AppError(
          `Insufficient stock for "${product.name}". Available: ${product.stock}`,
          400
        );
      }

      product.stock -= item.quantity;
      await product.save({ session });

      const lineTotal = product.price * item.quantity;
      total += lineTotal;

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
      });
    }

    const [order] = await Order.create(
      [{ user: userId, items: orderItems, total }],
      { session }
    );

    await session.commitTransaction();

    res.status(201).json({ success: true, data: { order } });
  } catch (error) {
    await session.abortTransaction();
    next(error);
  } finally {
    session.endSession();
  }
}

export async function listOrders(
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { page, limit, status } = req.query as unknown as {
      page: number;
      limit: number;
      status?: string;
    };

    const filter: Record<string, unknown> = { user: req.user!._id };

    if (status) {
      filter.status = status;
    }

    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      Order.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("items.product", "name category imageUrl"),
      Order.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: {
        orders,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
}
