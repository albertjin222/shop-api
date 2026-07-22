import { z } from "zod";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1).max(200).trim(),
    description: z.string().min(1).max(2000).trim(),
    price: z.coerce.number().min(0),
    stock: z.coerce.number().int().min(0).default(0),
    category: z.string().min(1).max(100).trim(),
    imageUrl: z.string().url().optional(),
    isActive: z.boolean().optional().default(true),
  }),
});

export const updateProductSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID"),
  }),
  body: z
    .object({
      name: z.string().min(1).max(200).trim().optional(),
      description: z.string().min(1).max(2000).trim().optional(),
      price: z.coerce.number().min(0).optional(),
      stock: z.coerce.number().int().min(0).optional(),
      category: z.string().min(1).max(100).trim().optional(),
      imageUrl: z.string().url().optional(),
      isActive: z.boolean().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided",
    }),
});

export const productIdSchema = z.object({
  params: z.object({
    id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID"),
  }),
});

export const listProductsSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    category: z.string().trim().optional(),
    search: z.string().trim().optional(),
    isActive: z
      .enum(["true", "false"])
      .optional()
      .transform((val) => (val === undefined ? undefined : val === "true")),
  }),
});

export type CreateProductInput = z.infer<typeof createProductSchema>["body"];
export type UpdateProductInput = z.infer<typeof updateProductSchema>["body"];
