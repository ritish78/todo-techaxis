import { Router, Request, Response } from "express";
import { authUser } from "src/middleware/authUser";
import { validateRequest } from "src/middleware/validateRequest";
import { todoSchema } from "src/controller/todoSchema";

const router = Router();

router.route("/").post(authUser, validateRequest(todoSchema), async (req: Request, res: Response) => {
  const { title, description } = req.body;
});

export default router;
