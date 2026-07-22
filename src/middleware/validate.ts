import { Request, Response, NextFunction } from "express";
import { AnyZodObject, ZodEffects } from "zod";

type ZodSchema = AnyZodObject | ZodEffects<AnyZodObject>;

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });
    next();
  };
}
