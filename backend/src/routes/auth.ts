import { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import { loginSchema, registerSchema } from "../controller/authSchema";
import { loginUser, logoutUser, registerUser } from "src/controller/auth";
import { Request, Response } from "express";
import { authUser } from "src/middleware/authUser";

const router = Router();

/**
 * @route
 * @params  email               string
 * @params  password            string
 */
router.post("/login", validateRequest(loginSchema), async (req: Request, res: Response) => {
  const { email, password } = req.body;

  await loginUser(res, email, password);

  res.status(200).json({ message: "User logged in successfully!" });
});

/**
 * @route
 * @params email              string
 * @params password           string
 * @params confirmPassword    string
 */
router.route("/register").post(validateRequest(registerSchema), async (req: Request, res: Response) => {
  const { email, password, confirmPassword } = req.body;

  await registerUser(res, email, password, confirmPassword);

  return res.status(201).json({ message: "Registered Sucessfully!" });
});

/**
 * @route
 */
router.route("/logout").post(authUser, async (req: Request, res: Response) => {
  await logoutUser(res);

  return res.status(200).json({ message: "Logged out Successfully!" });
});

export default router;
