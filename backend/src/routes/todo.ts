import { Router, Request, Response } from "express";
import { authUser } from "src/middleware/authUser";
import { validateRequest } from "src/middleware/validateRequest";
import { todoSchema } from "src/controller/todoSchema";
import { createTodo, getAllTodoOfUser, getTodoById } from "src/controller/todo";

const router = Router();

/**
 * @route POST /api/v1/todo
 */
router.route("/").post(authUser, validateRequest(todoSchema), async (req: Request, res: Response) => {
  const { title, description } = req.body;
  const userId = req.user?.user.id as string;

  await createTodo(userId, title, description);

  res.status(201).json({ message: "A new todo created!" });
});

/**
 * @route   GET     /api/v1/todo?page=1&limit=15
 */
router.route("/").get(authUser, async (req: Request, res: Response) => {
  const userId = req.user?.user.id as string;
  const limit = Number(req.params.limit) || 15;
  const page = Number(req.params.page) || 1;
  const skip = (page - 1) * limit;

  const listOfTodos = await getAllTodoOfUser(userId, limit, skip);

  res.status(200).json({ todos: listOfTodos });
});

/**
 * @route   GET     /api/v1/todo/:todoId
 */
router.route("/:todoId").get(authUser, async (req: Request, res: Response) => {
  const todoId = req.params.todoId as string;
  const userId = req.user?.user.id as string;

  const todo = await getTodoById(todoId, userId);

  return res.status(200).json({ todo });
});

export default router;
