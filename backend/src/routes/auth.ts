import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import { loginSchema } from "../controller/authSchema";

const router = Router();

/**
 * @route
 * @params  email               string
 * @params  password            string
 */
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  console.log({ email, password });
});

export default router;
