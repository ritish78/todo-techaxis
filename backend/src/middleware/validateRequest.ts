import { ZodError, ZodType } from "zod";
import { Request, Response, NextFunction } from "express";

export const validateRequest = (schema: ZodType) => (req: Request, res: Response, next: NextFunction) => {
  try {
    schema.parse({
      query: req.query,
      params: req.params,
      body: req.body,
    });

    next();
  } catch (error) {
    if (error instanceof ZodError) {
      return res
        .status(422)
        .json({ errors: error.issues.map((error) => ({ field: error.path[1], message: error.message })) });
    }
  }
};
